import Link from 'next/link';
import FieldInput from "@/components/Fields/FieldInput";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
// Soft UI icons
import DownloadIcon from '@mui/icons-material/Download';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useForm } from "react-hook-form";
import { Group } from "@/models";
import { Grow } from '@mui/material';

const Form = ({group}:{group?:Group}) => { 
    const { handleSubmit, control, formState: { errors }  } = useForm<Group>(
        {
            values: group,
            defaultValues: group
        }
    );
    const onSubmit = (data: Group) => {
        window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/Groups/Download/${data.fileName}`, '_blank', 'noopener,noreferrer');
    };
    return (
        <SoftBox mb={3} role="form" component="form" onSubmit={handleSubmit(onSubmit)}>
            <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                    <SoftBox>                       
                        <SoftTypography variant="h5" fontWeight="bold">Detalles del Grupo</SoftTypography>
                        <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                    </SoftBox>
                </SoftBox>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid  xs={12} md={4} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Nombre del grupo
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="name" disabled/>
                        </Grid>
                        <Grid md={8} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                    component="label"
                                    variant="caption"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    Excel de contactos
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="fileName" disabled/>
                        </Grid>
                        <Grid md={12} p={1}>
                            <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                <SoftButton color='dark' variant="contained" component={Link} href={`/Grupos`}>
                                    <ArrowBackIcon/>&nbsp;
                                    Atrás
                                </SoftButton>
                                <SoftButton color='info' variant='contained' type="submit">
                                    <DownloadIcon/>
                                    &nbsp;&nbsp;                                
                                    Descargar excel
                                </SoftButton>
                            </SoftBox>  
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </SoftBox>
    );
}
export default Form;