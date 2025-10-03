import { useEffect } from "react";
//Soft UI components
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftSelect from "@/components/SoftSelect";
import SoftTypography from "@/components/SoftTypography";
//Mui Material components
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import Grow from "@mui/material/Grow";
import Modal from "@mui/material/Modal";
//Libraries
import { Controller, SubmitHandler, useForm } from "react-hook-form";
//Icons
import SendIcon from '@mui/icons-material/Send';
//Hooks
import useAxios from "@/hooks/useAxios";
//Models
import { WhatsappStatus } from "@/models/WhatsappStatus";
//Store
import useWhatsappStore from "@/store/whatsappStore";
//Tools
import Notification from "@/tools/Notification";

interface ModalStatusProps {
    openModal: boolean;
    handleClose: () => void;
}
interface FormStatus {
    status: string;
    phone: string;
}
const ModalStatus = ({ openModal, handleClose }: ModalStatusProps) => {
    const style = {
        position: 'absolute',
        top: '35%',
        left: '35%',
        transform: 'translate(-50%, -50%)',
        width: 800,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: '10px',
    };
    const options = [
        { value: 'Cerrado cita completada', label: 'Cerrado cita completada' },
        { value: 'Regresar llamada', label: 'Regresar llamada' },
        { value: 'Caso de accidente transferido', label: 'Caso de accidente transferido' },
        { value: 'No interesado', label: 'No interesado' },
        { value: 'Nro fuera de servicio', label: 'Nro fuera de servicio' },
        { value: 'Cerrado Agendó cita', label: 'Cerrado Agendó cita' },
        { value: 'Regresar llamada agendada', label: 'Regresar llamada agendada' },
        { value: 'Otro tipo de caso', label: 'Otro tipo de caso' },
    ];
    const { contact, updateContact } = useWhatsappStore();

    const { loading, execute, error } = useAxios<WhatsappStatus>({});
    const { data: whatsappStatus, loading: loadingGet, execute: executeGet } = useAxios<WhatsappStatus>({});

    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormStatus>({
        defaultValues: whatsappStatus != null ? { status: whatsappStatus.status, phone: contact?.phoneNumber ?? '' } : {
            status: '',
            phone: ''
        },
        values: whatsappStatus != null ? { status: whatsappStatus.status, phone: contact?.phoneNumber ?? '' } : {
            status: '',
            phone: ''
        },
    });

    const onSubmit: SubmitHandler<FormStatus> = async (data) => {
        data.phone = contact?.phoneNumber!;
        await execute({
            url: `/api/WhatsappStatus/Insert`,
            method: 'POST',
            data: data,
        });
        updateContact({ ...contact!, status: data.status });
        handleClose();
        reset();
        const notification = new Notification();
        notification.showSuccess('Estatus actualizado', 'El estatus del contacto se actualizo correctamente')
    }

    useEffect(() => {
        if (openModal) {
            executeGet({
                url: `/api/WhatsappStatus/Get/${contact?.phoneNumber}`,
                method: 'GET',
            });
        }
    }, [openModal]);
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={() => { handleClose(); reset(); }}
            closeAfterTransition
        >
            <Grow in={openModal}>
                <Box
                    sx={style}
                    role="form"
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <SoftBox pb={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="h5">Estatus</SoftTypography>
                    </SoftBox>
                    <Grid container>
                        <Grid size={12} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Estatus
                                </SoftTypography>
                            </SoftBox>
                            <Controller
                                name="status"
                                control={control}
                                render={
                                    ({ field: { value, onChange } }) => (
                                        <SoftSelect
                                            placeholder="Estatus"
                                            type="text"
                                            defaultValue={options.filter(x => x.value == value)}
                                            value={options.filter(x => x.value == value)}
                                            options={options}
                                            onChange={(e: { value: string; label: string }) => onChange(e.value)}
                                            getOptionValue={(option: { value: string; label: string }) => { return option.value; }}
                                            getOptionLabel={(option: { value: string; label: string }) => option.value}
                                        />
                                    )
                                }
                            />
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid size={{ md: 12 }} p={1}>
                            <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                <SoftButton color={"secondary"} type="button" onClick={() => { handleClose(); reset(); }}>Cerrar</SoftButton>
                                <SoftButton color={'info'} iconOnly={true} p={2} type="submit">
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
                                </SoftButton>
                            </SoftBox>
                        </Grid>
                    </Grid>
                </Box>
            </Grow>
        </Modal>
    );
}
export default ModalStatus;