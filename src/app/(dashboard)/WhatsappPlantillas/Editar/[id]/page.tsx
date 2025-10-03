'use client';
import { use, useEffect, useState } from "react";
//Soft UI
import FieldInput from "@/components/Fields/FieldInput";
import SoftBox from "@/components/SoftBox"
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import SoftTagInput from "@/components/SoftTagInput";
//MUI components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import { Controller, useForm } from "react-hook-form";
import Link from 'next/link';
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
//Models
import { WhatsappTemplate } from "@/models";
//Hook
import Fetch from "@/tools/fetch";
//Libraries
import { useParams, useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
interface PageProps {
    params : { id: string }
}
const Page = () => {
    const params = useParams();
    const [ loading, setLoading ] = useState(false);
    const [ whatsappTemplate, setWhatsappTemplate ] = useState<WhatsappTemplate>();
    const { handleSubmit, control, watch, formState: { errors }  } = useForm<WhatsappTemplate>({
        defaultValues: {
            name: '',
            body: '',
            params: []
        },
        values: whatsappTemplate
    });
    const router = useRouter();
    const newSwal = Swal.mixin({
        customClass: {
          confirmButton: "button button-success",
          cancelButton: "button button-error",
        },
        buttonsStyling: false,
    });  
    const onSubmit = (data: WhatsappTemplate) => {
        setLoading(true);
        Fetch({url: '/api/WhatsappTemplate/Update', method: 'POST', body: JSON.stringify(data)}).then((response) => {
            if(response.ok)
            {
                newSwal.fire("Listo!", "Se ha guardado correctamente", "success");
                router.push('/WhatsappPlantillas');
            }
        }).finally(() => setLoading(false));
    }
    useEffect(() => {
        Fetch({url: `/api/WhatsappTemplate/Get/${params.id}`}).then(async (response) => {
            if(response.ok)
            {
                const data = await response.json();
                console.log(data);
                setWhatsappTemplate(data);
            }
        });
    }, [params.id]);
    return (
        <SoftBox pt={3} pb={3}>
            <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Editar plantilla de whatsapp</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text"> Nuevo rol para el acceso del sitio web </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                    <CardContent>
                        <Grid container>
                            <Grid size={3} p={1}>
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
                                <FieldInput control={control} name="name"/>
                            </Grid>
                            <Grid size={3} p={1}>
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
                                <FieldInput control={control} name="body"/>
                            </Grid>
                            <Grid size={3} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Content SID
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="contentSid"/>
                            </Grid>
                            <Grid size={3} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Parámetros
                                    </SoftTypography>
                                </SoftBox>
                                <Controller
                                    name="params"
                                    control={control}
                                    render={
                                        ({ field: { value, onChange } }) => (
                                            <SoftTagInput 
                                                placeholder={"Parámetros"} 
                                                tags={value} 
                                                onChange={onChange}
                                            />
                                        )
                                    }
                                />
                            </Grid>
                        </Grid>
                        <Grid container>
                            <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                <SoftButton color='dark' variant="contained" component={Link} href={`/WhatsappPlantillas`}>
                                    <ArrowBackIcon/>&nbsp;
                                    Atrás
                                </SoftButton>
                                <SoftButton color={'info'} variant='contained' type="submit">
                                    <Fade in={loading}>
                                        <CircularProgress color="inherit" size={"20px"} />
                                    </Fade>
                                    {
                                        !loading && (
                                            <SaveIcon/>
                                        )
                                    }
                                    &nbsp;&nbsp;
                                    Guardar
                                </SoftButton>
                            </SoftBox>  
                        </Grid>
                    </CardContent>
                </Card>
            </SoftBox>
            
        </SoftBox>
    );
}
export default Page;