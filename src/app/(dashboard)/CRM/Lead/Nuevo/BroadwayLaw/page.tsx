'use client';
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// Mui components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid2";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";

import { State } from "@/models/State";
import useSoftUIStore from "@/store/softUIStore";
import { Lead } from "@/models/Lead";
import FieldInput from "@/components/Fields/FieldInput";
import FormControlLabel from "@mui/material/FormControlLabel";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import SoftSelect from "@/components/SoftSelect";
import Fetch from "@/tools/fetch";
import { Toaster, toast } from "sonner";
const Page = () => {
    const [ saving, setSaving ] = useState(false);
    const [ loading, setLoading ] = useState(true);
    const [ states, setStates ] = useState<State[]>([]);
    const router = useRouter();
    const { sidenavColor } = useSoftUIStore();
    const { handleSubmit, control, formState: { errors } } = useForm<Lead & { postedFile: File[] }>();
    const caseType = [
        { "value": "8", "label": "Bicycle" },
        { "value": "10", "label": "Criminal Law" },
        { "value": "3", "label": "Dog Bite" },
        { "value": "12", "label": "Employment" },
        { "value": "13", "label": "Family Law" },
        { "value": "14", "label": "Lemon Law" },
        { "value": "11", "label": "Medical Malpractice" },
        { "value": "1", "label": "Motor Vehicle Accident (MVA)" },
        { "value": "2", "label": "Other" },
        { "value": "4", "label": "Pedestrian" },
        { "value": "6", "label": "Premises Liability" },
        { "value": "9", "label": "Scooter" },
        { "value": "-1", "label": "Workers Compensation" },
        { "value": "5", "label": "Wrongful Death" }
    ];
    const onSubmit = async (data: Lead & { postedFile: File[] }) => {
        setSaving(true);
        data.type = 'broadwayLaw';
        const body = JSON.stringify(data);
        const formData = new FormData();
        if(data.postedFile !== null && data.postedFile !== undefined && data.postedFile.length>0){
          for (var i = 0; i < data.postedFile.length; i++) {
            formData.append(`postedFile[${i}]`, data.postedFile[i]);
          }
        }
        Fetch({ url: '/api/Lead/Insert', method: 'POST', body }).then(async (res) => {
          if (res.ok) {
            const wc: Lead = await res.json();
            if(data.postedFile !== null && data.postedFile !== undefined && data.postedFile.length>0){
              Fetch({ url: `/api/Lead/Upload/${wc.id}`, method: 'POST', body: formData, contentType: false }).then((resFiles) => {
                if (resFiles.ok) {
                  toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                      <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                      <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
                    </SoftBox>
                  );
                  router.push('/CRM/Lead');
                }
                else
                {
                  toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                        <SoftTypography  variant="caption">Hubo un error al subir el archivo</SoftTypography>
                    </SoftBox>
                  );
                }
              }).finally(() => {
    
              });
            }
            else 
            {
              toast.success(
                <SoftBox p={1} display="flex" flexDirection="column">
                  <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                  <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
                </SoftBox>
              );
              router.push('/CRM/Lead');
            }
    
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
    useEffect(() => {
        setLoading(true);
        Fetch({ url: '/api/State/All' }).then(async (res) => {
          if(res.ok){
            const data = await res.json();
            setStates(data);
          }
        }).catch((e) => {
    
        }).finally(() => {
          setLoading(false);
        });
      }, []);
    return (
      <SoftBox pt={3} pb={3}>
        <Toaster richColors />
        <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
            <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                    <SoftBox>
                        <SoftTypography variant="h5" fontWeight="bold">Nueva Forma Lead - Broadway law</SoftTypography>
                        <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                    </SoftBox>
                </SoftBox>
                <CardContent>
                    <Grid container>
                        <Grid size={4} p={1}>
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
                        <Grid size={4} p={1}>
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
                        <Grid size={4} p={1}>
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
                        <Grid size={3} p={1}>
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
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                  Tipo de caso
                                </SoftTypography>
                            </SoftBox>
                            <Controller
                                name="caseType"
                                control={control}
                                render={
                                  ({ field: { value, onChange } }) => (
                                    <SoftSelect
                                      placeholder="Tipo de caso"
                                      type="text"
                                      defaultValue={caseType.filter(x => x.value == value)}
                                      value={caseType.filter(x => x.value == value)}
                                      options={caseType}
                                      onChange={(e: { value: number, label: string }) => onChange(e.value)}
                                      getOptionLabel={(option: { value: number, label: string }) => option.label}
                                    />
                                  )
                                }
                            />
                        </Grid>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                  Fecha de incidente
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="incidentDate" type="date" />
                        </Grid>
                        <Grid size={3} p={1}>
                            <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                                <FormControlLabel
                                  control={
                                    <FieldSwitch
                                      name={`areYouInjuredAnd`}
                                      value={false}
                                      control={control}
                                    />
                                  }
                                  label={
                                    <SoftBox display="flex" flexDirection="column" ml={3}>
                                      <SoftTypography
                                        variant="caption"
                                        color="dark"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                      >
                                        ¿Está lesionado y/o dolorido por el accidente?
                                      </SoftTypography>
                                    </SoftBox>
                                  }
                                />
                            </SoftBox>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                  ¿De quién fue la culpa del accidente?
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="whosFaultWasTheAccident" />
                        </Grid>
                        <Grid size={5} p={1}>
                            <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                                <FormControlLabel
                                  control={
                                    <FieldSwitch
                                      name={`didYouObtainTheOtherPartysDriversLicenseAndInsuranceInformation`}
                                      value={false}
                                      control={control}
                                    />
                                  }
                                  label={
                                    <SoftBox display="flex" flexDirection="column" ml={3}>
                                      <SoftTypography
                                        variant="caption"
                                        color="dark"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                      >
                                        ¿Ha obtenido los datos del carné de conducir y del seguro de la otra parte?
                                      </SoftTypography>
                                    </SoftBox>
                                  }
                                />
                            </SoftBox>
                        </Grid>
                        <Grid size={4} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                 ¿Recibió tratamiento médico?
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="didYouReceiveMedicalTreatment" />
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                 ¿Dónde ocurrió el accidente?
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="whereDidTheAccidentHappen" />
                        </Grid>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                 Fecha de nacimiento
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="birthDate" type="date" />
                        </Grid>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                    Dirección
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="address" />
                        </Grid>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                > 
                                    Dirección 2
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="address2" />
                        </Grid>
                    </Grid>
                    <Grid container>
                                
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                > 
                                    Estado
                                </SoftTypography>
                            </SoftBox>
                            <Controller
                                name="state"
                                control={control}
                                render={
                                  ({ field: { value, onChange } }) => (
                                    <SoftSelect
                                      placeholder="Estado"
                                      type="text"
                                      defaultValue={states.filter(x => x.cEstado == value)}
                                      value={states.filter(x => x.cEstado == value)}
                                      options={states}
                                      onChange={(e: State) => onChange(e.cEstado)}
                                      getOptionLabel={(option: State) => `${option.cEstado} ${option.name}`}
                                    />
                                  )
                                }
                            />
                        </Grid>
                        <Grid size={3} p={1}>
                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                <SoftTypography
                                  component="label"
                                  variant="caption"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                > 
                                    Código postal
                                </SoftTypography>
                            </SoftBox>
                            <FieldInput control={control} name="postalCode" />
                        </Grid>
                        <Grid size={3} p={1}>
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
                            <FieldInput control={control} name="summary" multiline rows={3}  />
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
                                Adjuntar Archivo
                              </SoftTypography>
                            </SoftBox>
                            <FieldInputFile control={control} name="postedFile" />
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid size={12} p={1}>
                            <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/Lead/Nuevo`}>
                                    <ArrowBackIcon />&nbsp;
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