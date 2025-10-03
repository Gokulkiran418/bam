import { useState } from "react";
//Mui Components
import Grid from "@mui/material/Grid2";
import Box from "@mui/material/Box";
import Grow from "@mui/material/Grow";
import Modal from "@mui/material/Modal";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
//Soft Components
import SoftAlert from "@/components/SoftAlert";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import FieldInput from "@/components/Fields/FieldInput";
//Library
import { SubmitHandler, useForm } from "react-hook-form";
import useSoftUIStore from "@/store/softUIStore";
import SaveIcon from '@mui/icons-material/Save';
import { Note } from "@/models/Prospectus";
import useAuthStore from "@/store/authStore";

interface NoteFormProps {
    openModal: boolean;
    handleClose: () => void;
    addNote: (note: Note) => void;
}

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

const NoteForm = ({ openModal, handleClose, addNote }: NoteFormProps) => {
    const { sidenavColor } = useSoftUIStore();
    const { user } = useAuthStore();
    
    const [error, setError] = useState<string | null>(null);

    const { handleSubmit, control, formState: { errors }, reset } = useForm<{ body: string }>({
        defaultValues:{body:''}
    });

    const onSumit: SubmitHandler<{ body: string }> = async ({ body }) => {
        console.log(body);
        const note: Note = {
            body,
            creationBy: user?.username ?? '',
            creationOn: new Date().toISOString()
        };
        addNote(note)
        reset();
        handleClose();
    }

    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={() => { handleClose }}
            closeAfterTransition
        >
            <Grow in={openModal}>
                <Box sx={style} component="form" role="form" onSubmit={handleSubmit(onSumit)}>
                    <SoftBox pb={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="h5">Agregar Nota</SoftTypography>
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
                                    Nota
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="body" multiline rows={3} />
                        </Grid>
                        <Grid size={12} p={1}>
                            {
                                error && (
                                    <SoftAlert color='error'>{error}</SoftAlert>
                                )
                            }
                        </Grid>
                        <Grid size={12} p={1} >
                            <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                <SoftButton color={"secondary"} type="button" onClick={() => { handleClose(); }}>Cerrar</SoftButton>
                                <SoftButton color={sidenavColor} iconOnly={true} p={2} type="submit">
                                    <Fade in={false}>
                                        <CircularProgress color="inherit" size={"20px"} />
                                    </Fade>
                                    {
                                        !false && (
                                            <SaveIcon />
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
export default NoteForm;