'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from 'next/navigation';
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
// Mui components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import CircularProgress from "@mui/material/CircularProgress";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FieldInput from "@/components/Fields/FieldInput";
import { useForm, Controller } from "react-hook-form";
import { Lead } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import { Toaster, toast } from "sonner";
interface PageProps {
  params: { id: string }
}

const Page = () => {
  const params = useParams();
  const [ saving, setSaving ] = useState(false);
  const [ loading, setLoading ] = useState(false);
  const [ lead, setLead ] = useState<Lead & { postedFile: File[] }>({
    id: "",
    operatorName: "",
    first: "",
    last: "",
    phone: "",
    email: "",
    caseType: "-1",
    incidentDate: new Date(),
    areYouInjuredAnd: false,
    whosFaultWasTheAccident: "",
    didYouObtainTheOtherPartysDriversLicenseAndInsuranceInformation: "",
    didYouReceiveMedicalTreatment: "",
    whereDidTheAccidentHappen: "",
    birthDate: new Date(),
    address: "",
    address2: "",
    state: "",
    postalCode: "",
    summary: "",
    type: "sweetJames",
    send: false,
    compaign: null,
        mobile: null,
        sourceFirm: null,
        source: null,
    active: true,
    creationBy: "",
    creationOn: new Date(),
    postedFile: []
  });
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<Lead>({
    defaultValues: lead,
    values: lead
  });
  const onSubmit = async (data: Lead ) => {
    setSaving(true);
    const body = JSON.stringify(data);
    Fetch({ url: '/api/Lead/Update', method: 'POST', body }).then(async (res) => {
      if (res.ok) {
        const lead: Lead = await res.json();
        toast.success(
            <SoftBox p={1} display="flex" flexDirection="column">
              <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
              <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
            </SoftBox>
        );
      }
      else {
        toast.error(
          <SoftBox p={1} display="flex" flexDirection="column">
              <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
              <SoftTypography  variant="caption">Hubo un error al actualizar</SoftTypography>
          </SoftBox>
        );
      }
    }).catch((e) => {
      toast.error(
        <SoftBox p={1} display="flex" flexDirection="column">
            <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
            <SoftTypography  variant="caption">Hubo un error al actualizar</SoftTypography>
        </SoftBox>
      );
    }).finally(() => {
      setSaving(false);
    });

  }
  useEffect(() => {
    setLoading(true);
    if (params.id != undefined && params.id != "") {
      Fetch({ url: `/api/Lead/${params.id}` }).then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          setLead(data);
        }
      }).finally(() => {
        setLoading(false);
        });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <SoftBox pt={3} pb={3}>
      <Toaster richColors />
      <Grid container spacing={2}>
        <Grid size={12} p={1}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <SoftBox mb={3}>
              <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                  <SoftBox>
                    <SoftTypography variant="h5" fontWeight="bold">Editar Forma Lead - Swanson Law</SoftTypography>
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
                    <Grid size={6} p={1}>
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
                    <Grid size={12} p={1}>
                      <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                        <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/Lead`}>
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
        </Grid>
      </Grid>
    </SoftBox >
  );
}
export default Page;
