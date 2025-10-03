import { useEffect, useState } from "react";
//Soft UI components
import FieldInput from "@/components/Fields/FieldInput";
import SoftAvatar from "@/components/SoftAvatar";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftSelect from "@/components/SoftSelect";
import SoftTypography from "@/components/SoftTypography";
import SoftAlert from "@/components/SoftAlert";
import SoftSocialButton from "@/components/SoftSocialButton";
import SoftBadge from "@/components/SoftBadge";
//Models
import { Country, WhatsappTemplate } from "@/models";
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
//Icons
import SendIcon from '@mui/icons-material/Send';
import ReportIcon from '@mui/icons-material/Report';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
//Store
import useWhatsappStore from "@/store/whatsappStore";
//Hooks
import Fetch from "@/tools/fetch";
//My components
import ItemTemplate from "@/components/pages/mensajes/Whatsapp/ItemTemplate";
import useWhatsappService from "@/service/useWhatsappService";

interface ModalNewMessage {
    openModal: boolean;
    handleClose: (success?: boolean) => void;
    execute: (data: any) => void;
}
interface FormNewMessage {
    dial: string;
    phone: string;
    message: string;
    client?: string; // Client ID when in client mode
}
const ModalNewMessage = ({ openModal, handleClose, execute }: ModalNewMessage) => {
    const { phone, clients, isClientMode, setIsClientMode, selectedClient, setSelectedClient } = useWhatsappStore();
    const { darkMode } = useSoftUIStore();
    const [countries, setCountries] = useState<Country[]>([]);
    const [templates, setTemplates] = useState<WhatsappTemplate[]>([]);
    const [defaultClients, setDefaultClients] = useState<FormattedClient[]>([]);
    const [loadingDefaults, setLoadingDefaults] = useState(false);
    const [errorCountry, setErrorCountry] = useState<string | null>(null);
    const [errorTemplate, setErrorTemplate] = useState<string | null>(null);
    const [messageMode, setMessageMode] = useState<'client' | 'manual'>('manual');

    const { sendTemplate } = useWhatsappService();
    const { execute: executeSendTemplate, loading, data, error } = sendTemplate;
    const { control, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormNewMessage>();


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
        top: `${Math.max(10, Math.min(30, (windowSize.height - 600) / windowSize.height * 100))}%`,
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
    const onSubmit: SubmitHandler<FormNewMessage> = async (data) => {
        let targetPhone: string;
        if (messageMode === 'client' && selectedClient) {
            // Use client's phone number
            targetPhone = `+${selectedClient.dial}${selectedClient.phone}`;
        } else {
            // Use manual entry
            targetPhone = `+${data.dial}${data.phone}`;
        }

        const model = {
            from: `+${phone!.dial}${phone!.phone}`,
            to: targetPhone,
            contentSid: data.message
        };
        
        const whatsapp = await executeSendTemplate({
            url: `/api/Twilio/Whatsapp/Template/Send`,
            method: 'POST',
            data: model
        });        
        
        if (whatsapp) {
            reset();
            setMessageMode('manual');
            setSelectedClient(null);
            handleClose(true);
            await execute({ url: `/api/Twilio/Whatsapp/Contacts/+${phone!.dial}${phone!.phone}` });
        }
    }

    // Handle client selection
    const handleClientChange = (client: FormattedClient | null) => {
        setSelectedClient(client);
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
        }
    };
    useEffect(() => {
        Fetch({ url: '/api/Countries/All' }).then(async (response) => {
            if (response.ok) {
                const data = await response.json();
                setCountries(data);
            }
            else {
                const data = await response.text();
                setErrorCountry(data);
            }
        });
        Fetch({ url: `/api/Twilio/Whatsapp/Templates` }).then(async (response) => {
            if (response.ok) {
                const data = await response.json();
                setTemplates(data);
            }
            else {
                const data = await response.text();
                setErrorTemplate(data);
            }
        })
    }, []);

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
            setDefaultClients([]); // Clear default clients for fresh load next time
        }
    }, [openModal]);
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={() => { handleClose(); reset();  }}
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
                                            formatOptionLabel={(option: FormattedClient) => (
                                                <SoftBox display="flex" flexDirection="row" alignItems="center" justifyContent="space-between">
                                                    <SoftBox>
                                                        <SoftTypography variant="button" fontWeight="medium">
                                                            {option.fullName}
                                                        </SoftTypography>
                                                        <SoftTypography variant="caption" color="secondary" display="block">
                                                            +{option.dial} {option.phone}
                                                        </SoftTypography>
                                                    </SoftBox>
                                                    <SoftBadge
                                                        badgeContent="Cliente"
                                                        variant="contained"
                                                        color="success"
                                                        size="xs"
                                                    />
                                                </SoftBox>
                                            )}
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
                                            maxMenuHeight={300}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    )}

                    {/* Manual Phone Entry */}
                    {messageMode === 'manual' && (
                        <Grid container>
                        <Grid size={{md:errorCountry == null ? 5 : 4}} p={1}>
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
                                    ({ field: { value, onChange } }) => (
                                        <SoftSelect
                                            placeholder="Lada"
                                            type="text"
                                            defaultValue={countries.filter(x => x.dial == value)}
                                            value={countries.filter(x => x.dial == value)}
                                            options={countries}
                                            onChange={(e: Country) => onChange(e.dial)}
                                            getOptionValue={(option: Country) => { return option.id; }}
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
                                        <SoftBox display="flex" alignItems="center" justifyContent="center" style={{ height: "100%" }}>
                                            <Tooltip title={errorCountry} arrow>
                                                <ReportIcon color="error" />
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
                        <Grid size={{md:errorTemplate === null ? 12 : 11}} p={1} >
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Plantilla
                                </SoftTypography>
                            </SoftBox>
                            <Controller
                                name="message"
                                control={control}
                                render={
                                    ({ field: { value, onChange } }) => (
                                        <SoftSelect
                                            isSearchable={false}
                                            placeholder="Seleccionar plantilla"
                                            options={templates}
                                            size="medium"
                                            style={{ width: '100%', backgroundColor: 'white' }}
                                            onChange={(e: WhatsappTemplate) => onChange(e.contentSid)}
                                            getOptionLabel={(option: WhatsappTemplate) => (<ItemTemplate template={option} />)}
                                            getOptionValue={(option: WhatsappTemplate) => { return option; }}
                                        />
                                    )
                                }
                            />
                        </Grid>
                        {
                            errorTemplate !== null && (
                                <Grow in>
                                    <Grid size={{md:1}} p={1}>
                                        <SoftBox display="flex" alignItems="center" justifyContent="center" style={{ height: "100%" }}>
                                            <Tooltip title={errorTemplate} arrow>
                                                <ReportIcon color="error" />
                                            </Tooltip>
                                        </SoftBox>
                                    </Grid>
                                </Grow>
                            )
                        }
                    </Grid>
                    {
                        error !== null && (
                            <Grid container>
                                <Grid size={12} p={1}>
                                    <SoftAlert color="error">
                                        {error.message}
                                    </SoftAlert>
                                </Grid>
                            </Grid>
                        )
                    }
                    </SoftBox>

                    {/* Action Buttons - Always visible */}
                    <SoftBox mt={3} flexShrink={0}>
                        <Grid container>
                            <Grid size={12} p={1}>
                                <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                    <SoftButton color={"secondary"} type="button" onClick={() => { handleClose(); reset(); }}>Cerrar</SoftButton>
                                    <SoftSocialButton 
                                        color="whatsapp" 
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
                                                        <SendIcon />
                                                    </Fade>
                                                )
                                        }
                                    </SoftSocialButton>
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