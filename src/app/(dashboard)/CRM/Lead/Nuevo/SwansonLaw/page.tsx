'use client';
//Next 
import { useRouter } from 'next/navigation';
import Link from "next/link";
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";
// Mui components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid2";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
//library
import { Toaster, toast } from "sonner";
import { Controller, useForm } from "react-hook-form";
//Store
import useSoftUIStore from "@/store/softUIStore";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import FieldInput from "@/components/Fields/FieldInput";

import { Lead } from "@/models";
import Fetch from "@/tools/fetch";
import { useState } from 'react';
const Page = () => {
    const router = useRouter();
    const { sidenavColor } = useSoftUIStore();
    const [ saving, setSaving ] = useState(false);
    const [ loading, setLoading ] = useState(true);
    const { handleSubmit, control, formState: { errors } } = useForm<Lead>();
    const onSubmit = async (data: Lead ) => {
        setSaving(true);
        data.type = 'swansonLaw';
        const body = JSON.stringify(data);
        Fetch({ url: '/api/Lead/Insert', method: 'POST', body }).then(async (res) => {
            if (res.ok) {
                const lead: Lead = await res.json();
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                      <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                      <SoftTypography  variant="caption">Se ha Agrego correctamente</SoftTypography>
                    </SoftBox>
                  );
                  router.push('/CRM/Lead');
            }
            else {
                toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                        <SoftTypography  variant="caption">Hubo un error al insertar</SoftTypography>
                    </SoftBox>
                  );
            }
        }).catch((e) => {
            console.log(e);
            toast.error(
              <SoftBox p={1} display="flex" flexDirection="column">
                  <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                  <SoftTypography  variant="caption">Hubo un error al insertar</SoftTypography>
              </SoftBox>
            );
        }).finally(() => {
            setSaving(false);
        });
    }

    return (
        <SoftBox pt={3} pb={3}>
            <Toaster richColors />
            <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Nueva Forma Lead - Swanson Law</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                    <CardContent>
                        <Grid container>
                            <Grid size={{xs:12, md:4}} p={1}>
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
                                <FieldInput control={control} name="first" />
                            </Grid>
                            <Grid size={{xs:12, md:4}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Apellidos
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="last" />
                            </Grid>
                            <Grid size={{xs:12, md:4}} p={1}>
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
                        <Grid container>
                            <Grid size={{xs:12, md:4}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Correo electrónico
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="email" />
                            </Grid>
                            <Grid size={{xs:12, md:6}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Resumen
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="summary"  multiline rows={3} />
                            </Grid>
                        </Grid>
                        <Grid container>
                            <Grid size={12} p={1}>
                                <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                    <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/Lead/Nuevo`}>
                                        <ArrowBackIcon />
                                        &nbsp;
                                        Atrás
                                    </SoftButton>
                                    <SoftButton color={sidenavColor} variant='contained' type="submit">
                                        <Fade in={saving}>
                                            <CircularProgress color="inherit" size={"20px"} />
                                        </Fade>
                                        {
                                            !saving && (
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
        </SoftBox>
    );
}
export default Page;