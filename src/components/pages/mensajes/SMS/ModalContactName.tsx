'use client';
import React, {useState} from "react";
//Mui components
import Modal from "@mui/material/Modal";
import Grow from "@mui/material/Grow";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid2";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
//Mui icons
import SendIcon from "@mui/icons-material/Send";
import ErrorIcon from "@mui/icons-material/Error";
//Soft UI components
import SoftTypography from "@/components/SoftTypography";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import FieldInput from "@/components/Fields/FieldInput";
import SoftAlert from "@/components/SoftAlert";

import {SubmitHandler, useForm} from "react-hook-form";
import {Contact} from "@/models";
import {valibotResolver} from "@hookform/resolvers/valibot";
import {pipe, object, string, nonEmpty} from "valibot";
import Fetch from "@/tools/fetch";
//Store
import useSmsStore from "@/store/smsStore";

interface FormNameContact {
    name: string;
}

interface ModalContactNameProps {
    openModal: boolean;
    handleClose: () => void;
}

const ModalContactName = ({openModal, handleClose }: ModalContactNameProps) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const { contact, phone, setContacts, setPhone, setContact, setMessages } = useSmsStore();

    const schema = object({
        name: pipe(string('Nombre es requerido'), nonEmpty('Nombre es requerido')),
    });
    const {control, handleSubmit, reset, formState: {errors}} = useForm<FormNameContact>({
        defaultValues: {
            name: contact?.name ?? ""
        },
        resolver: valibotResolver(schema),
    });
    const style = {
        position: 'absolute',
        top: '35%',
        left: '35%',
        transform: 'translate(-50%, -50%)',
        width: 600,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: '10px',
    };
    const onSubmit: SubmitHandler<FormNameContact> = async (data) => {
        setLoading(true);
        try {
            console.log(data);
            const form = {
                Name: data.name,
                Phone: contact?.phone,
            };

            Fetch({url: `/api/Contacts/Insert`, method: 'POST', body: JSON.stringify(form)}).then(async (response) => {
                if (response.ok) {
                    handleClose();
                    reset();
                    Fetch({url:`/api/Telnyx/Contacts/+${phone!.dial}${phone!.phone}`}).then(async (response)=>{
                        if(response.ok){
                            const data = await response.json();
                            setContacts(data);
                        }
                    });
                    
                    setContact({
                        ...contact!,
                        name: data.name,
                    });
                }
            });
        } catch (e:any) {
            setError(e.toString());
        } finally {
            setLoading(false);
        }
    }
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={() => {
                handleClose();
                reset();
            }}
            closeAfterTransition
        >
            <Grow in={openModal}>
                <Box
                    sx={style}
                    role="form"
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <SoftBox lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="h5">{contact?.name == null ? "Agregar Nombre" : "Cambiar de Nombre"}</SoftTypography>
                    </SoftBox>
                    <Grid container>
                        <Grid size={{md: 12}} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Nombre
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="name" error={!!errors.name}/>
                            {errors.name && <SoftTypography variant="caption" color="error">
                                {errors.name.message}
                            </SoftTypography>}
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid size={{md: 12}} p={1}>
                            <SoftBox mt={3} textAlign="center">
                                {
                                    error !=null && (
                                        <SoftAlert color="error">
                                            <ErrorIcon/>&nbsp;
                                            {error}
                                        </SoftAlert>
                                    )
                                }
                            </SoftBox>
                            <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                <SoftButton color={"secondary"} type="button" onClick={() => {
                                    handleClose();
                                    reset();
                                }}>Cerrar</SoftButton>
                                <SoftButton color={'info'} iconOnly={true} p={2} type="submit">
                                    {
                                        loading ? (
                                                <Fade in={loading}>
                                                    <CircularProgress color="inherit" size={"20px"}/>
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
                </Box>
            </Grow>
        </Modal>
    );
}
export default ModalContactName;