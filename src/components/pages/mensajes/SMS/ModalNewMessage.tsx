import { useEffect, useState } from "react";
//Soft UI components
import FieldInput from "@/components/Fields/FieldInput";
import SoftAvatar from "@/components/SoftAvatar";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftSelect from "@/components/SoftSelect";
import SoftTypography from "@/components/SoftTypography";
import SoftAlert from "@/components/SoftAlert";
import SoftBadge from "@/components/SoftBadge";
//Models
import { Country, PhoneNumber } from "@/models";
import { FormattedClient, formatClientForMessaging } from "@/hooks/useUserClients";
import { clientService } from "@/service/clientService";
//react-select components
import Async from "react-select/async";
import styles from "@/components/SoftSelect/styles";
import colors from "@/assets/theme/base/colors";
import useSoftUIStore from "@/store/softUIStore";
//Mui components
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Grow from "@mui/material/Grow";
import Grid from "@mui/material/Grid2";
import Tooltip from "@mui/material/Tooltip";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
//Libraries
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
//Icons
import SendIcon from '@mui/icons-material/Send';
import ReportIcon from '@mui/icons-material/Report';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import WarningIcon from '@mui/icons-material/Warning';
import SmsIcon from '@mui/icons-material/Sms';
//Store
import useSmsStore from "@/store/smsStore";
//Hooks
import Fetch from "@/tools/fetch";


interface ModalNewMessage {
    openModal: boolean;
    handleClose: (success?: boolean) => void;
    setContacts: (data: any) => void;
}
interface FormNewMessage {
    dial: string;
    phone: string;
    message: string;
    client?: string; // Client ID when in client mode
}
const ModalNewMessage = ( { openModal, handleClose, setContacts }: ModalNewMessage ) => {
    const { phone, clients, isClientMode, setIsClientMode, selectedClient, setSelectedClient } = useSmsStore();
    const { darkMode } = useSoftUIStore();
    const [ countries, setCountries] =   useState<Country[]>([]);
    const [ defaultClients, setDefaultClients ] = useState<FormattedClient[]>([]);
    const [ loadingDefaults, setLoadingDefaults ] = useState(false);
    const [ loading, setLoading ] = useState(false);
    const [ error, setError ] = useState< string | null >(null);
    const [ errorCountry, setErrorCountry ] = useState< string | null >(null);
    const [ messageMode, setMessageMode ] = useState<'client' | 'manual'>('manual');
    const [ phoneValidationError, setPhoneValidationError ] = useState<string | null>(null);
    const { control, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormNewMessage>();


    // Choose endpoint by phone origin (previous implementation behavior)
    const getSmsSendUrlByOrigin = (p: PhoneNumber): string => {
        return p?.origen === "Twilio" ? `/api/Twilio/SMS/Send` : `/api/Telnyx/Send`;
    };

    // Mapping from dial codes to ISO country codes for PhoneInput component
    const dialToCountryMap: Record<string, string> = {
        "52": "MX", // Mexico
        "51": "PE", // Peru
        "1": "US",  // USA/Canada
    };
    




    const [windowSize, setWindowSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 1200,
        height: typeof window !== 'undefined' ? window.innerHeight : 800
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        if (typeof window !== 'undefined') {
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    // Function to load all clients for default options
    const loadDefaultClients = async () => {
        if (loadingDefaults || defaultClients.length > 0) return;

        setLoadingDefaults(true);
        try {
            const resp = await clientService.paginate({
                search: '', // Empty string to get ALL clients
                isActive: true,
                companyFilter: 'all',
                limit: 1000 // Set a high limit to get all clients
            });

            const formatted = (resp.data || [])
                .filter((c) => !!c.primaryPhone)
                .map(formatClientForMessaging);

            setDefaultClients(formatted);
        } catch (error) {
            console.error('Error loading default clients:', error);
        } finally {
            setLoadingDefaults(false);
        }
    };

    const style = {
        position: 'absolute',
        top: `${Math.max(10, Math.min(30, (windowSize.height - 700) / windowSize.height * 100))}%`,
        left: '30%',
        transform: 'translate(-50%, -50%)',
        width: Math.min(600, windowSize.width * 0.9),
        maxHeight: '85vh',
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
    };
    
    const onSubmit : SubmitHandler<FormNewMessage> = async (data) => {
        setError(null); // Clear any previous errors
        setLoading(true);
        
        let targetPhone: string;
        if (messageMode === 'client' && selectedClient) {
            // Use client's phone number
            targetPhone = `+${selectedClient.dial}${selectedClient.phone}`;
        } else {
            // Use manual entry
            targetPhone = `+${data.dial}${data.phone}`;
        }

        const model = {
            from:`+${phone!.dial}${phone!.phone}`,
            to: targetPhone,
            message: data.message
        };
        
        const url = getSmsSendUrlByOrigin(phone!);
        
        Fetch({url:url, body: JSON.stringify(model), method: 'POST'}).then(async (response) => {
            if(response.ok)
            {
                reset();
                setMessageMode('manual');
                setSelectedClient(null);
                handleClose(true);
                
                // Refresh contacts
                Fetch({url:`/api/Telnyx/Contacts/+${phone!.dial}${phone!.phone}`}).then(async (contactResponse) => {
                    if(contactResponse.ok)
                    {
                        const contactData = await contactResponse.json();
                        setContacts(contactData);
                    }
                    else 
                    {
                        const errorData = await contactResponse.text();
                        setError(errorData);
                    }
                });
            }
            else
            {
                const errorString = await response.text();
                setError(errorString);
            }
        }).catch((error) => {
            setError(error.toString());
        }).finally(() => setLoading(false));
    }
    
    // Handle client selection
    const handleClientChange = (client: FormattedClient | null) => {
        setSelectedClient(client);
        setPhoneValidationError(null);
        if (client) {
            setValue('dial', client.dial);
            setValue('phone', client.phone);
        }
    };

    // Handle mode change
    const handleModeChange = (newMode: 'client' | 'manual') => {
        setMessageMode(newMode);
        setIsClientMode(newMode === 'client');
        if (newMode === 'manual') {
            setSelectedClient(null);
            setValue('dial', '');
            setValue('phone', '');
            setPhoneValidationError(null);
        }
    };

    // Validate client phone number using react-phone-number-input
    const validateClientPhone = (client: FormattedClient | null) => {
        if (!client) return null;
        
        const fullPhone = `+${client.dial}${client.phone}`;
        
        // Use react-phone-number-input's built-in validation
        if (!isValidPhoneNumber(fullPhone)) {
            const countryCode = dialToCountryMap[client.dial];
            const countryName = countryCode ? new Intl.DisplayNames(['es'], { type: 'region' }).of(countryCode) : 'desconocido';
            return `El número de teléfono no es válido para ${countryName}`;
        }
        
        return null;
    };

    useEffect(() => {
        Fetch({url:'/api/Countries/All'}).then(async (data)=>{
            if(data.ok)
            {
                const response  = await data.json();
                setCountries(response)
                setErrorCountry(null);
            }
            else
            {
                const errorString = await data.text();
                setErrorCountry(errorString);
            }
        });
    },[]);

    // Load default clients when modal opens in client mode
    useEffect(() => {
        if (openModal && messageMode === 'client') {
            loadDefaultClients();
        }
    }, [openModal, messageMode]);

    // Reset form when modal closes
    useEffect(() => {
        if (!openModal) {
            setMessageMode('manual');
            setSelectedClient(null);
            setError(null);
            setPhoneValidationError(null);
            setDefaultClients([]); // Clear default clients for fresh load next time
        }
    }, [openModal]);

    // Validate phone when client changes
    useEffect(() => {
        if (selectedClient && messageMode === 'client') {
            const validationError = validateClientPhone(selectedClient);
            setPhoneValidationError(validationError);
        }
    }, [selectedClient, messageMode]);

    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={()=>{handleClose(); reset(); setError(null);}}
            closeAfterTransition
        >
            <Grow in={openModal}>
                <Box 
                    sx={style}
                    role="form"
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    {/* Header - Always visible */}
                    <SoftBox pb={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center" flexShrink={0}>
                        <SoftTypography variant="h5">Nuevo Mensaje</SoftTypography>    
                    </SoftBox>

                    {/* Scrollable Content Area */}
                    <SoftBox sx={{ flex: 1, overflow: 'auto', pr: 1 }}>

                    {/* Message Mode Toggle */}
                    <SoftBox mb={3}>
                        <SoftBox mb={1}>
                            <SoftTypography variant="caption" fontWeight="bold">
                                Tipo de destinatario
                            </SoftTypography>
                        </SoftBox>
                        <ToggleButtonGroup
                            value={messageMode}
                            exclusive
                            onChange={(_, newMode) => newMode && handleModeChange(newMode)}
                            size="small"
                            fullWidth
                        >
                            <ToggleButton value="client" disabled={clients.length === 0}>
                                <PersonIcon sx={{ mr: 1 }} />
                                Cliente 
                            </ToggleButton>
                            <ToggleButton value="manual">
                                <PhoneIcon sx={{ mr: 1 }} />
                                Número manual
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </SoftBox>

                    {/* Provider selection removed: routing is determined by phone.origen */}

                    {/* Client Selection */}
                    {messageMode === 'client' && (
                        <Grid container>
                            <Grid size={12} p={1}>
                                <Grid container spacing={2}>
                                    <Grid size={{ xs: 12, md: 12 }}>
                                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                            <SoftTypography
                                                component="label"
                                                variant="caption"
                                                fontWeight="bold"
                                                textTransform="capitalize"
                                            >
                                                Seleccionar Cliente
                                            </SoftTypography>
                                        </SoftBox>
                                        <Async
                                            placeholder="Buscar y seleccionar cliente..."
                                            loadOptions={async (inputValue) => {
                                                try {
                                                    // If search term provided, filter clients; otherwise return all default clients
                                                    if (inputValue && inputValue.length > 0) {
                                                        const resp = await clientService.paginate({
                                                            search: inputValue,
                                                            isActive: true,
                                                            companyFilter: 'all',
                                                            limit: 1000
                                                        });

                                                        const formatted = (resp.data || [])
                                                            .filter((c) => !!c.primaryPhone)
                                                            .map(formatClientForMessaging);
                                                        return formatted;
                                                    } else {
                                                        // Return all preloaded clients when no search term
                                                        return defaultClients;
                                                    }
                                                } catch (error) {
                                                    console.error('Error loading clients:', error);
                                                    return [];
                                                }
                                            }}
                                            value={selectedClient}
                                            onChange={(option) => handleClientChange(option as FormattedClient)}
                                            isClearable
                                            isSearchable
                                            cacheOptions
                                            defaultOptions={defaultClients}
                                            isLoading={loadingDefaults}
                                            getOptionValue={(option: FormattedClient) => option.id || ''}
                                            formatOptionLabel={(option: FormattedClient) => {
                                                const fullPhone = `+${option.dial}${option.phone}`;
                                                const isValid = isValidPhoneNumber(fullPhone);
                                                return (
                                                    <SoftBox display="flex" flexDirection="row" alignItems="center" justifyContent="space-between">
                                                        <SoftBox>
                                                            <SoftTypography variant="button" fontWeight="medium">
                                                                {option.fullName}
                                                            </SoftTypography>
                                                            <SoftTypography
                                                                variant="caption"
                                                                color={isValid ? "secondary" : "error"}
                                                                display="block"
                                                            >
                                                                {isValid ? fullPhone : `+${option.dial}${option.phone} (Inválido)`}
                                                            </SoftTypography>
                                                        </SoftBox>
                                                        <SoftBox display="flex" flexDirection="row" alignItems="center" gap={1}>
                                                            {!isValid && (
                                                                <WarningIcon color="error" fontSize="small" />
                                                            )}
                                                            <SoftBadge
                                                                badgeContent="Cliente"
                                                                variant="contained"
                                                                color={isValid ? "info" : "error"}
                                                                size="xs"
                                                            />
                                                        </SoftBox>
                                                    </SoftBox>
                                                );
                                            }}
                                            styles={styles("medium", false, false, darkMode) as any}
                                            theme={(theme) => ({
                                                ...theme,
                                                colors: {
                                                    ...theme.colors,
                                                    primary25: darkMode ? colors.grey[700] : colors.light.main,
                                                    primary: darkMode ? colors.grey[700] : colors.light.main,
                                                },
                                            })}
                                            menuPosition="fixed"
                                            menuPlacement="auto"
                                            maxMenuHeight={200}
                                            minMenuHeight={100}
                                            menuShouldScrollIntoView={true}
                                            menuShouldBlockScroll={false}
                                            closeMenuOnScroll={false}
                                        />
                                    </Grid>
                                </Grid>
                                
                                {/* Warning for invalid clients */}
                                {clients.some(client => {
                                    const fullPhone = `+${client.dial}${client.phone}`;
                                    return !isValidPhoneNumber(fullPhone);
                                }) && (
                                    <Grid size={12} p={1}>
                                        <SoftBox display="flex" alignItems="center" gap={1}>
                                            <WarningIcon color="warning" fontSize="small" />
                                            <SoftTypography variant="caption" color="warning">
                                                Algunos clientes tienen números de teléfono inválidos y no se muestran en la lista
                                            </SoftTypography>
                                        </SoftBox>
                                    </Grid>
                                )}
                            </Grid>
                            
                            {/* Client Phone Display with Validation */}
                            {selectedClient && (
                                <Grid size={12} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Número del Cliente
                                        </SoftTypography>
                                    </SoftBox>
                                    <PhoneInput
                                        international
                                        countryCallingCodeEditable={false}
                                        defaultCountry={dialToCountryMap[selectedClient.dial] as any || undefined}
                                        value={`+${selectedClient.dial}${selectedClient.phone}`}
                                        onChange={() => {}} // Required prop but not used since disabled
                                        disabled={true}
                                        className={phoneValidationError ? 'PhoneInput--error' : ''}
                                        style={{
                                            width: '100%',
                                            padding: '12px',
                                            border: phoneValidationError ? '1px solid #d32f2f' : '1px solid #ccc',
                                            borderRadius: '4px',
                                            fontSize: '14px',
                                            backgroundColor: '#f5f5f5'
                                        }}
                                    />
                                    {phoneValidationError && (
                                        <SoftBox mt={1} display="flex" alignItems="center" gap={1}>
                                            <WarningIcon color="warning" fontSize="small" />
                                            <SoftTypography variant="caption" color="warning">
                                                {phoneValidationError}
                                            </SoftTypography>
                                        </SoftBox>
                                    )}
                                </Grid>
                            )}
                        </Grid>
                    )}

                    {/* Manual Phone Entry */}
                    {messageMode === 'manual' && (
                        <Grid container>
                            <Grid size={{md:errorCountry == null ? 5 : 4 }} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Lada
                                </SoftTypography>
                            </SoftBox>
                            <Controller 
                                name="dial"
                                control={control}
                                render={ 
                                    ({field: { value, onChange }})=>(
                                        <SoftSelect
                                            placeholder="Lada"
                                            type="text"
                                            defaultValue={countries.filter(x=>x.dial==value) }
                                            value={countries.filter(x=>x.dial==value)}
                                            options={countries}
                                            onChange={(e:Country)=>onChange(e.dial)}
                                            getOptionValue={(option: Country) => { return option.id;}}
                                            getOptionLabel={(option: Country) => (
                                                <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                                    <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/img/flags/${option.fifa}.png`} size="xs" alt={option.fifa} variant="rounded" />
                                                    <SoftTypography variant="caption" verticalAlign="middle">{` +${option.dial}`}</SoftTypography>
                                                </SoftBox>
                                            )}
                                        />
                                    )
                                }
                            />
                        </Grid>
                        {
                            errorCountry !== null && (
                                <Grow in>
                                    <Grid size={{md:1}} p={1}>
                                        <SoftBox display="flex" alignItems="center" justifyContent="center" style={{ height:"100%"}}>
                                            <Tooltip title={errorCountry} arrow>
                                                <ReportIcon color="error"/>
                                            </Tooltip>
                                        </SoftBox>
                                    </Grid>
                                </Grow>
                            )
                        }
                        <Grid size={{md:7}} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Teléfono
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="phone" />
                        </Grid>
                        </Grid>
                    )}
                    <Grid container>
                        <Grid size={{md:12}} p={1} >
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Mensaje
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="message" multiline rows={5} />
                        </Grid>
                    </Grid>

                    {
                        error!==null && (
                            <Grid container>
                                <Grid size={{md:12}} p={1}>
                                    <SoftAlert color="error">
                                        {error}
                                    </SoftAlert>
                                </Grid>
                            </Grid>
                        )
                    }
                    </SoftBox>

                    {/* Action Buttons - Always visible */}
                    <SoftBox mt={3} flexShrink={0}>
                        <Grid container>
                            <Grid size={{md:12}} p={1}>
                                <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                    <SoftButton color={"secondary"} type="button" onClick={()=> {handleClose(); reset(); setError(null);}}>Cerrar</SoftButton>
                                    <SoftButton 
                                        color={'info'}
                                        iconOnly={true}
                                        p={2}
                                        type="submit"
                                        disabled={messageMode === 'client' && !selectedClient}
                                    >
                                        {
                                            loading === true ? (
                                                <Fade in={loading}>
                                                    <CircularProgress color="inherit" size={"20px"} />
                                                </Fade>
                                            ) :
                                            (
                                                <Fade in={!loading}>
                                                    <SendIcon/>
                                                </Fade>
                                            )
                                        }
                                    </SoftButton>
                                </SoftBox>
                            </Grid>
                        </Grid>
                    </SoftBox>
                </Box>
            </Grow>
        </Modal>
    );
}
export default ModalNewMessage;