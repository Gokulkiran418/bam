'use client';
import SoftBox from "@/components/SoftBox";
import Card from "@mui/material/Card";
import SoftTypography from "@/components/SoftTypography";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid2";
import FieldInput from "@/components/Fields/FieldInput";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import SoftAlert from "@/components/SoftAlert";
import ErrorIcon from "@mui/icons-material/Error";
import SoftButton from "@/components/SoftButton";
import Link from "next/link";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
import SaveIcon from "@mui/icons-material/Save";
import useSoftUIStore from "@/store/softUIStore";
import { useState } from "react";
import { Note, Prospectus } from "@/models/Prospectus";
import Fetch from "@/tools/fetch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Notes from "@/components/pages/crm/Prospectos/Notes";
import MainForm from "@/components/pages/crm/Prospectos/MainForm";

const Page = () => {
    const { sidenavColor } = useSoftUIStore();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [prospectus, setProspectus] = useState<Prospectus>({
        id: '',
        operatorName: '',
        name: '',
        phone: '',
        address: '',
        area: '',
        notes: '',
        noteList: [],
        status: '',
        statusQA: '',
        transferred: '',
        referred: false,
        referredName: '',
        referredPhone: '',
        updatedBy: '',
        updatedOn: '',
        creationBy: '',
        creationOn: '',
    });
    const [notes, setNotes] = useState<Note[]>(prospectus.noteList);

    const { handleSubmit, control, formState: { errors } } = useForm<Prospectus>();

    const addNote = (note: Note) => {
        setNotes([...notes, note]);
    }

    const onSubmit: SubmitHandler<Prospectus> = async (data) => {
        setLoading(true)
        //data.notes = notes;
        const body = JSON.stringify(data);
        
        Fetch({ url: '/api/Prospectuses/Insert', method: 'POST', body }).then((result) => {
            if (result.ok) {
                setError(null);
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold" variant="caption">Listo</SoftTypography>
                        <SoftTypography variant="caption">Se ha actualizado correctamente</SoftTypography>
                    </SoftBox>
                );
                router.push('/CRM/Prospectos');

            }
            else {
                console.log(result);
                setError('Hubo un error al guardar');
            }
        }).finally(() => setLoading(false));
    }
    return (
        <SoftBox pt={3} pb={3}>
            <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Nuevo Prospecto</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                    <CardContent>
                        <MainForm control={control}/>
                        <Grid container spacing={2}>
                            <Grid size={12} p={1}>
                                {
                                    error != null && (
                                        <SoftAlert color="error">
                                            <ErrorIcon />&nbsp;
                                            {error}
                                        </SoftAlert>
                                    )
                                }
                            </Grid>
                            <Grid size={12} p={1}>
                                <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                    <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/Prospectos`}>
                                        <ArrowBackIcon />&nbsp;
                                        Atrás
                                    </SoftButton>
                                    <SoftButton color={sidenavColor} variant='contained' type="submit">
                                        <Fade in={loading}>
                                            <CircularProgress color="inherit" size={"20px"} />
                                        </Fade>
                                        {
                                            !loading && (
                                                <SaveIcon />
                                            )
                                        }
                                        &nbsp;&nbsp;
                                        Guardar
                                    </SoftButton>
                                </SoftBox>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </SoftBox>
            <SoftBox mb={3}>
                <Notes notes={notes} addNote={addNote} />
            </SoftBox>
        </SoftBox>
    );
}
export default Page;