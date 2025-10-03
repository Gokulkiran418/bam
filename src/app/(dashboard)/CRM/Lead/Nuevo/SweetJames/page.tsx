'use client';
import Link from "next/link";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
// Mui components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEffect, useState } from "react";
import FieldInput from "@/components/Fields/FieldInput";
import { useForm, Controller } from "react-hook-form";
import { Lead } from "@/models";
import { Divider, FormControlLabel, Radio, RadioGroup, Skeleton } from "@mui/material";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import { useRouter } from 'next/navigation'
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";

import SoftSelect from "@/components/SoftSelect";
import { State } from "@/models/State";
import { Toaster, toast } from "sonner";

const Page = () => {
  const [ saving, setSaving ] = useState(false);
  const [ loading, setLoading ] = useState(true);
  const [ states, setStates ] = useState<State[]>([]);
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<Lead & { postedFile: File[] }>();
  const onSubmit = async (data: Lead & { postedFile: File[] }) => {
    setSaving(true);
    data.type = 'sweetJames';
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
              console.log('Files uploaded');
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
                    <SoftTypography  variant="caption">Hubo un error al insertar</SoftTypography>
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
      else 
      {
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
  const caseType = [
    { value: 'Automobile Accident', label: 'Automobile Accident' },
    { value: 'Slip and Fall', label: 'Slip and Fall' },
    { value: 'Wrongful Death', label: 'Wrongful Death' },
    { value: 'Premise Liability', label: 'Premise Liability' },
    { value: 'Pedestrian', label: 'Pedestrian' },
    { value: 'Motorcycle', label: 'Motorcycle' },
    { value: 'Electric Scooter', label: 'Electric Scooter' },
    { value: 'Bicycle', label: 'Bicycle' },
    { value: 'Animal Incident', label: 'Animal Incident' },
    { value: 'Mass Tort', label: 'Mass Tort' },
  ];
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
      <form onSubmit={handleSubmit(onSubmit)}>
        <SoftBox mb={3}>
          <Card>
            <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
              <SoftBox>
                <SoftTypography variant="h5" fontWeight="bold">Nueva Forma Lead - Sweet James</SoftTypography>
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
                <Grid size={{xs:12, md:4}} p={1}>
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
                          onChange={(e: { value: string, label: string }) => onChange(e.value)}
                          getOptionLabel={(option: { value: string, label: string }) => option.label}
                        />
                      )
                    }
                  />
                </Grid>
                <Grid size={{xs:12, md:4}} p={1}>
                  {
                    loading  == false ? (
                      <>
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
                      </>
                    ) : (
                      <>
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <Skeleton variant="text" width={100} height={20} />
                        </SoftBox>
                        <Skeleton variant="rounded" width={'100%'} height={40} />
                      </>
                    )
                  }
                  
                </Grid>
              </Grid>
              <Grid container>
                <Grid columns={{xs:12, md:5}} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      Description
                    </SoftTypography>
                  </SoftBox>
                  <FieldInput control={control} name="summary" />
                </Grid>
                <Grid columns={{xs:12, md:4}} p={1}>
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
                  <FieldInputFile control={control} name="postedFile" multiple />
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
      </form>
    </SoftBox>
  );
}
export default Page;
