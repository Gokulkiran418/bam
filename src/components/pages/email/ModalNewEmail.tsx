'use client';
import { useEffect, useState } from "react";
//MUI Components
import Modal from "@mui/material/Modal";
import Grow from "@mui/material/Grow";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid2";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftEditor from "@/components/SoftEditor";
import SoftButton from "@/components/SoftButton";
import FieldInput from "@/components/Fields/FieldInput";
//Libraries
import { Controller, SubmitHandler, useForm } from "react-hook-form";
//Icons
import SendIcon from '@mui/icons-material/Send';
//Hook
import Fetch from "@/tools/fetch";
//Models
import { Configuration } from "@/models";
import useAuthStore from "@/store/authStore";
//My components
import ClientSelector from "./ClientSelector";
//Types
import { Client } from "@/service/clientService";

interface ModalNewEmailProps {
    openModal: boolean;
    handleClose: (success?: boolean) => void;    
}

interface IForm {
    from: string;
    to: string;
    subject: string;
    body: string;
}

const ModalNewEmail = ({openModal, handleClose }: ModalNewEmailProps) => {
    const { user } =  useAuthStore();
    const [ activeTab, setActiveTab ] = useState<'client' | 'manual'>('client');
    const [ selectedClient, setSelectedClient ] = useState<Client | null>(null);
    const [ email, setEmail ] = useState<Configuration>({
        id: '',
        name: '',
        value: '',
        creationBy: '',
        creationOn: new Date(),
        updatedBy: null,
        updatedOn: null
    });
    const [ loading, setLoading ] = useState(false);
    
    const { control, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<IForm>({
        defaultValues:{
            from: email.value,
            to: '',
            subject: `Saludos cordiales, soy ${user?.name??""}`,
            body: ''
        },
        values:{
            from: email.value,
            to: '',
            subject: `Saludos cordiales, soy ${user?.name??""}`,
            body: ''
        },
    });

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

    // Watch for client selection changes to auto-populate "to" field
    useEffect(() => {
        if (selectedClient && activeTab === 'client') {
            setValue('to', selectedClient.primaryEmail);
        }
    }, [selectedClient, activeTab, setValue]);

    // Watch for tab changes to reset client selection when switching to manual mode
    useEffect(() => {
        if (activeTab === 'manual') {
            setSelectedClient(null);
            setValue('to', '');
        }
    }, [activeTab, setValue]);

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

    // Custom scrollbar styles
    const scrollbarStyles = {
        '&::-webkit-scrollbar': {
            width: '8px',
        },
        '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
            borderRadius: '4px',
        },
        '&::-webkit-scrollbar-thumb': {
            background: '#c1c1c1',
            borderRadius: '4px',
            '&:hover': {
                background: '#a8a8a8',
            },
        },
        '&::-webkit-scrollbar-thumb:hover': {
            background: '#a8a8a8',
        },
        // Firefox scrollbar
        scrollbarWidth: 'thin',
        scrollbarColor: '#c1c1c1 #f1f1f1',
    };

    const onSubmit : SubmitHandler<IForm> = async (data) => {
        setLoading(true);        
        Fetch({url: `/api/Email/Send`, body: JSON.stringify(data), method: 'POST'}).then(async (data)=>{
            if(data.ok)
            {
                reset();
                setSelectedClient(null);
                setActiveTab('client');
                handleClose(true);
            }
        }).finally(() => setLoading(false));
    }

    const handleCloseModal = () => {
        reset();
        setSelectedClient(null);
        setActiveTab('client');
        handleClose();
    };

    useEffect(()=>{ 
        Fetch({url: `/api/Configuration/Email`, method: 'GET'}).then(async (response)=>{
            if(response.ok)
            {
                const data = await response.json();
                console.log(data);
                setEmail(data);
            }
        })
    }, []);

    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={handleCloseModal}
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
                        <SoftTypography variant="h5">Nuevo Correo electrónico</SoftTypography>
                    </SoftBox>

                    {/* Scrollable Content Area with Custom Scrollbar */}
                    <SoftBox sx={{ 
                        flex: 1, 
                        overflow: 'auto', 
                        pr: 1,
                        ...scrollbarStyles
                    }}>

                    {/* Tab Navigation */}
                    <SoftBox mb={3}>
                        <Tabs 
                            value={activeTab} 
                            onChange={(e, value) => setActiveTab(value)}
                            variant="fullWidth"
                            color="info"
                            sx={{
                                '& .MuiTab-root': {
                                    minHeight: '48px',
                                    fontSize: '0.875rem',
                                    fontWeight: 500
                                },
                                '& .MuiTabs-indicator': {
                                    height: '3px'
                                }
                            }}
                        >
                            <Tab label="Cliente" value="client" />
                            <Tab label="Manual" value="manual" />
                        </Tabs>
                    </SoftBox>

                    {/* Client Mode Tab Content */}
                    {activeTab === 'client' && (
                        <>
                            <Grid container>
                                <Grid size={12} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Seleccionar cliente
                                        </SoftTypography>
                                    </SoftBox>
                                    <ClientSelector 
                                        selectedClient={selectedClient}
                                        onClientSelect={setSelectedClient}
                                    />
                                </Grid>
                            </Grid>
                            <Grid container>
                                <Grid size={{md:6}} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            De
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="from" disabled/>
                                </Grid>
                                <Grid size={{md:6}} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Para
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="to" disabled/>
                                </Grid>
                            </Grid>
                            <Grid container>
                                <Grid size={12} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Asunto
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="subject" />
                                </Grid>                        
                            </Grid>
                            <Grid container>
                                <Grid size={12} p={1}>
                                    <Controller
                                        name="body"
                                        control={control}
                                        render={
                                          ({ field: { value, onChange } }) => (
                                            <SoftEditor setValue={onChange}/>
                                          )
                                        }
                                    />
                                </Grid>
                            </Grid>
                        </>
                    )}

                    {/* Manual Mode Tab Content */}
                    {activeTab === 'manual' && (
                        <>
                            <Grid container>
                                <Grid size={{md:6}} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            De
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="from" disabled/>
                                </Grid>
                                <Grid size={{md:6}} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Para
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="to" />
                                </Grid>
                            </Grid>
                            <Grid container>
                                <Grid size={12} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Asunto
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="subject" disabled/>
                                </Grid>                        
                            </Grid>
                            <Grid container>
                                <Grid size={12} p={1}>
                                    <Controller
                                        name="body"
                                        control={control}
                                        render={
                                          ({ field: { value, onChange } }) => (
                                            <SoftEditor setValue={onChange}/>
                                          )
                                        }
                                    />
                                </Grid>
                            </Grid>
                        </>
                    )}
                    </SoftBox>

                    {/* Action Buttons - Always visible */}
                    <SoftBox mt={3} flexShrink={0}>
                        <Grid container>
                            <Grid size={12} p={1}>
                                <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                    <SoftButton color={"secondary"} type="button" onClick={handleCloseModal}>
                                        Cerrar
                                    </SoftButton>
                                    <SoftButton color={'info'} iconOnly={true} p={2} type="submit">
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

export default ModalNewEmail;