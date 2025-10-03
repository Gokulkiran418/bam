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
import ErrorIcon from '@mui/icons-material/Error';
import { useState } from "react";
import FieldInput from "@/components/Fields/FieldInput";
import { useForm, Controller } from "react-hook-form";
import { PI } from "@/models";
import { Divider, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import { useRouter } from 'next/navigation'
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import SoftAlert from "@/components/SoftAlert";
const Page = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError]=useState<string>();
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<PI & { postedFile?: File[] }>();
  const onSubmit = async (data: PI & { postedFile?: File[] }) => {
    setLoading(true);
    const body = JSON.stringify(data);
    
    Fetch({ url: '/api/PI/Insert', method: 'POST', body }).then(async (res) => {
      if (res.ok) {
        const pi: PI = await res.json();        
        if(data.postedFile && data.postedFile.length > 0) {
          const formData = new FormData();
          for (var i = 0; i < data.postedFile.length; i++) {
            formData.append(`postedFile[${i}]`, data.postedFile[i]);
          }
          Fetch({ url: `/api/PI/Upload/${pi.id}`, method: 'POST', body: formData, contentType: false }).then((resFiles) => {
            if (resFiles.ok) {
              console.log('Files uploaded');
              router.push('/CRM/PI');
            }
          })
        }
        else {
          router.push('/CRM/PI');
        }
      }
      else {
        const message = await res.text();
        setError(message);
      }
    }).catch((e) => {
      setError(e.toString())
    }).finally(() => {
      setLoading(false);
    });


  }
  return (
    <SoftBox pt={3} pb={3}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <SoftBox mb={3}>
          <Card>
            <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
              <SoftBox>
                <SoftTypography variant="h5" fontWeight="bold">Nueva Forma PI</SoftTypography>
                <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
              </SoftBox>
            </SoftBox>
            <CardContent>
              <Grid container spacing={2}>
                <Grid size={{xs:12, md:3}} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      como se entero de nosotros
                    </SoftTypography>
                  </SoftBox>
                  <FieldInput control={control} name="hearAboutUs" />
                </Grid>
                <Grid size={{xs:12, md:3}} p={1}>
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
                  <FieldInput control={control} name="name" />
                </Grid>
                <Grid size={{xs:12, md:3}} p={1}>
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
                <Grid size={{xs:12, md:3}} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      Teléfono 2
                    </SoftTypography>
                  </SoftBox>
                  <FieldInput control={control} name="phone2" />
                </Grid>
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
                <Grid size={4} p={1}>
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
                <Grid size={4} p={1}>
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
                <Grid container>
                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Donde ocurrió el accidente
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="whereTheAccidentOcurred" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Fecha y hora del accidente
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="accidentDate" type="date" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Reporte de la tienda/Policía
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="storeReport" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                      <FormControlLabel
                        control={
                          <FieldSwitch
                            name={`hasPhotos`}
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
                              Tiene fotos o videos
                            </SoftTypography>
                          </SoftBox>
                        }
                      />
                    </SoftBox>
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid size={4} p={1}>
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
                  <Grid size={4} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Como ocurrió el accidente
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="howTheAccidentOccurred" />
                  </Grid>
                  <Grid size={4} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Partes lastimadas
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="injuredParties" />
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid size={4} p={1}>
                    <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                      <FormControlLabel
                        control={
                          <FieldSwitch
                            name={`thereWasAWarning`}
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
                              Había algún tipo de advertencia por parte de la tienda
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
                        ¿Cual?
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="whichWarning" />
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid size={6} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Raza de perro
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="dogBreed" />
                  </Grid>
                  <Grid size={6} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Reporte de control animal
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="animalControlReport" />
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid size={6} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Nombre del culpable
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="nameCulprit" />
                  </Grid>
                  <Grid size={6} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Aseguranza
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="insurance" />
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid size={4} p={1}>
                    <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                      <FormControlLabel
                        control={
                          <FieldSwitch
                            name={`ambulanceArrives`}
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
                              Llego la ambulancia
                            </SoftTypography>
                          </SoftBox>
                        }
                      />
                    </SoftBox>
                  </Grid>
                  <Grid size={4} p={1}>
                    <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                      <FormControlLabel
                        control={
                          <FieldSwitch
                            name={`wentToDoctor`}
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
                              Fue Al Doctor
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
                        Ultima cita
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="lastDate" type="date" />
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
                        Cuantas veces a ido al doctor
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="manyTimesDoctor" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Horario en que le pueden llamar y que dia descansa
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="callingHours" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                      <FormControlLabel
                        control={
                          <FieldSwitch
                            name={`hasLawyer`}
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
                              Tiene Abogado
                            </SoftTypography>
                          </SoftBox>
                        }
                      />
                    </SoftBox>
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                      <FormControlLabel
                        control={
                          <FieldSwitch
                            name={`claimWcAa`}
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
                              Algún reclamo resiente de WC o AA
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
                        Comentarios
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="comments" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Abogado que tomo el reclamo
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="claimLawyer" />
                  </Grid>
                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Consultando con
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="consulted" />
                  </Grid>

                  <Grid size={3} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Firmo
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="signed" />
                  </Grid>
                </Grid>
                <Grid size={12}>
                  <Divider />
                </Grid>
                <Grid size={12} p={1}>
                  <SoftTypography variant="h6" fontWeight="bold">Referido</SoftTypography>
                </Grid>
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
                  <FieldInput control={control} name="referredName" />
                </Grid>
                <Grid size={4} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      Numero de teléfono
                    </SoftTypography>
                  </SoftBox>
                  <FieldInput control={control} name="referredPhone" />
                </Grid>
                <Grid size={4} p={1}>
                  <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                    <FormControlLabel
                      control={
                        <FieldSwitch
                          name={`referredHasLawyer`}
                          value={false}
                          control={control}
                        />
                      }
                      label={
                        <SoftBox display="flex" flexDirection="column" ml={2}>
                          <SoftTypography
                            variant="caption"
                            color="dark"
                            fontWeight="bold"
                            textTransform="capitalize"
                          >
                            Tiene abogado
                          </SoftTypography>
                        </SoftBox>
                      }
                    />
                  </SoftBox>
                </Grid>
                <Grid size={12} p={1}>
                  {
                    error !=null && (
                      <SoftAlert color="error"> 
                        <ErrorIcon/>&nbsp;
                        {error}
                      </SoftAlert>
                    )
                  }
                </Grid>
                <Grid size={12} p={1}>
                  <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                    <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/PI`}>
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
      </form >
    </SoftBox >
  );
}
export default Page;
