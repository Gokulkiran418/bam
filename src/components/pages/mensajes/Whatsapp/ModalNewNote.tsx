import FieldInput from "@/components/Fields/FieldInput";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import Grow from "@mui/material/Grow";
import Modal from "@mui/material/Modal";
import { SubmitHandler, useForm } from "react-hook-form";
import SendIcon from '@mui/icons-material/Send';
import useWhatsappNoteService from "@/service/useWhatsappNote";
import useWhatsappStore from "@/store/whatsappStore";

interface ModalnNewNoteProps {
    openModal: boolean;
    handleClose: () => void;
}

interface FormNewNote {
    note: string;
    phone: string;
}
const ModalNewNote = ({ openModal, handleClose }: ModalnNewNoteProps) => {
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
    const { contact } = useWhatsappStore();
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormNewNote>();
    const { insert } = useWhatsappNoteService();
    const { data, loading, execute, error } = insert;
    const onSubmit: SubmitHandler<FormNewNote> = async (data) => {
        data.phone=`${contact?.phoneNumber}`;
        await execute({
            url: `/api/WhatsappNotes/Insert`,
            method: `POST`,
            data
        });
        handleClose();
        reset();
    }
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={() => { handleClose(); }}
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
                        <SoftTypography variant="h5">Nueva nota</SoftTypography>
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
                                    Mensaje
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="note" multiline rows={5} />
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
export default ModalNewNote;