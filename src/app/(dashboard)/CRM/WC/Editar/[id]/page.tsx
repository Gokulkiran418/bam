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
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import CircularProgress from "@mui/material/CircularProgress";
import HeadCell from "@/components/reactTable/HeadCell";
import { Divider, FormControlLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from "@mui/material";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import ErrorIcon from '@mui/icons-material/Error';
import DeleteIcon from '@mui/icons-material/Delete';
import FieldInput from "@/components/Fields/FieldInput";
import { useForm, Controller } from "react-hook-form";
import { WC } from "@/models";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import FieldCheckbox from "@/components/Fields/FieldCheckbox";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import SoftAlert from "@/components/SoftAlert";
interface PageProps {
  params: { id: string }
}

const Page = () => {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError]=useState<string>();
  const [wc, setWC] = useState<WC & { postedFile: File[] }>({
    id: "",
    operatorName: "",
    hearAboutUs: "",
    date: new Date(),
    name: "",
    phone: "",
    phone2: "",
    email: "",
    birthDate: new Date(),
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    companyName: "",
    companyAddress: "",
    startJob: new Date(),
    jobTime: "",
    continuesWorking: false,
    terminationDate: new Date(),
    backWork: false,
    lastDayWork: new Date(),
    hoursWorkedPerWeek: 0,
    workElsewhere: "",
    howLong: "",
    paidPerWeek: "",
    paidPerHour: "",
    workPerformed: "",
    howPaid: "",
    injuredParties: "",
    describesInjuredParts: "",
    placeWorkerInjured: "",
    specific: false,
    ct: false,
    injuryDate: new Date(),
    reported: false,
    verbal: false,
    written: false,
    reportingDate: "",
    whomReporting: "",
    goToDoctor: false,
    firstDate: new Date(),
    lastDate: new Date(),
    callingHours: "",
    claimCompensation: false,
    hasLawyer: false,
    nameLawyer: "",
    timeLawyer: "",
    claimWcAa: false,
    claimLawyer: "",
    consulted: "",
    signed: "",
    referredName: "",
    referredPhone: "",
    referredHasLawyer: null,
    files: [],
    active: true,
    creationBy: "",
    creationOn: new Date(),
    postedFile: []
  });
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<WC & { postedFile: File[] }>({
    defaultValues: wc,
    values: wc
  });
  const onSubmit = async (data: WC & { postedFile: File[] }) => {
    setLoading(true);
    const body = JSON.stringify(data);
    const formData = new FormData();
    const files: string[] = [];
    for (var i = 0; i < data.postedFile.length; i++) {
      formData.append(`postedFile[${i}]`, data.postedFile[i]);
      files.push(data.postedFile[i].name);
    }
    Fetch({ url: '/api/WC/Update', method: 'POST', body }).then(async (res) => {
      if (res.ok) {
        const wc: WC = await res.json();
        Fetch({ url: `/api/WC/Upload/Add/${wc.id}`, method: 'POST', body: formData, contentType: false }).then((resFiles) => {
          if (resFiles.ok) {
            console.log('Files uploaded');
            if (wc.files != null)
              wc.files.push(...files);
            //router.push('/CRM/WC');
          }
        }).finally(() => {

        });
      }
      else {
        const message = await res.text();
        setError(message);
      }
    }).catch((e) => {
      setError(e.toString());
    }).finally(() => {
      setLoading(false);
    });

  }
  const downloadFile = () => {
    window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/Wc/Download/${wc.id}`, '_blank', 'noopener,noreferrer');
  }
  const deleteFile = (name: string) => {
    Fetch({ url: `/api/Wc/File/Delete/${wc.id}?fileName=${name}`, method: 'POST' }).then((res) => {
      if (res.ok) {
        setWC({ ...wc, files: wc.files?.filter(x => x != name) ?? [] });
      }
    });
  }
  const dateFormat = (date: Date) => {
    const newDate = new Date(date);
    const year = newDate.getFullYear();
    const month = newDate.getMonth() + 1 < 10 ? `0${newDate.getMonth() + 1}` : newDate.getMonth() + 1;
    const day = newDate.getDate() < 10 ? `0${newDate.getDate()}` : newDate.getDate();
    return `${year}-${month}-${day}`;
  }
  useEffect(() => {
    if (params.id != undefined && params.id != "") {
      Fetch({ url: `/api/wc/${params.id}` }).then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          if (data.birthDate != null)
            data.birthDate = dateFormat(data.birthDate);
          if (data.injuryDate != null)
            data.startJob = dateFormat(data.startJob);
          if (data.terminationDate != null)
            data.terminationDate = dateFormat(data.terminationDate);
          if (data.lastDayWork != null)
            data.lastDayWork = dateFormat(data.lastDayWork);
          if (data.injuryDate != null)
            data.injuryDate = dateFormat(data.injuryDate);
          if (data.reportingDate != null)
            data.reportingDate = dateFormat(data.reportingDate);
          if (data.firstDate != null)
            data.firstDate = dateFormat(data.firstDate);
          if (data.lastDate != null)
            data.lastDate = dateFormat(data.lastDate);
          setWC(data);
        }
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <SoftBox pt={3} pb={3}>
      <Grid container spacing={2}>
        <Grid size={9} p={1}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <SoftBox mb={3}>
              <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                  <SoftBox>
                    <SoftTypography variant="h5" fontWeight="bold">Editar Forma WC</SoftTypography>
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
                    <Grid size={{xs:12, md:4}} p={1}>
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
                    <Grid size={{xs:12, md:4}} p={1}>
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
                    <Grid size={12}>
                      <Divider />
                    </Grid>
                    <Grid size={12}>
                      <SoftTypography variant="h6" fontWeight="bold">Contacto de emergencia</SoftTypography>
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
                      <FieldInput control={control} name="emergencyContactName" />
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
                      <FieldInput control={control} name="emergencyContactPhone" />
                    </Grid>
                    <Grid size={12}>
                      <Divider />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Compañía
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="companyName" />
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
                      <FieldInput control={control} name="companyAddress" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Fecha que entro a trabajar
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="startJob" type="date" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Tiempo trabajo
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="jobTime" />
                    </Grid>
                    <Grid size={2} p={1}>
                      <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                        <FormControlLabel
                          control={
                            <FieldSwitch
                              name={`continuesWorking`}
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
                                Sigue trabajando
                              </SoftTypography>
                            </SoftBox>
                          }
                        />
                      </SoftBox>
                    </Grid>
                    <Grid size={2} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Fecha de despido
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="terminationDate" type="date" />
                    </Grid>
                    <Grid size={2} p={1}>
                      <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                        <FormControlLabel
                          control={
                            <FieldSwitch
                              name={`backWork`}
                              value={false}
                              defaultChecked={false}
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
                                Regreso a trabajar
                              </SoftTypography>
                            </SoftBox>
                          }
                        />
                      </SoftBox>
                    </Grid>
                    <Grid size={2} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Ultimo dia de trabajo
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="lastDayWork" type="date" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Horas  trabajadas a la semana
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="hoursWorkedPerWeek" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Trabaja  en otro lugar
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="workElsewhere" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Cuanto tiempo
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="howLong" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Cuanto le pagaban al  semana
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="paidPerWeek" />
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Cuanto le pagan la hora
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="paidPerHour" />
                    </Grid>
                    <Grid size={4} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Trabajo  que desempeña
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="workPerformed" />
                    </Grid>
                    <Grid size={8} p={1}>
                      <SoftBox display="flex" alignItems="start" justifyContent="center" height="100%" width="100%" flexDirection="column">
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                          >
                            Como le pagan
                          </SoftTypography>
                        </SoftBox>
                        <SoftBox display="flex" flexDirection="row" alignItems="center" justifyContent="space-between" width="100%">
                          <Controller
                            control={control}
                            name="howPaid"
                            render={
                              ({ field }) => (
                                <RadioGroup {...field} row>
                                  <FormControlLabel
                                    value="CIA"
                                    control={<Radio />}
                                    label="CIA"
                                  />
                                  <FormControlLabel
                                    value="Efectivo"
                                    control={<Radio />}
                                    label="Efectivo"
                                  />
                                  <FormControlLabel
                                    value="Otro"
                                    control={<Radio />}
                                    label="Otro"
                                  />
                                </RadioGroup>
                              )
                            }
                          />
                        </SoftBox>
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
                          Partes lastimadas
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="injuredParties" />
                    </Grid>
                    <Grid size={4} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Describe como se lastimo
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="describesInjuredParts" />
                    </Grid>
                    <Grid size={4} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Lugar donde trabajaba que  se lastimo físicamente
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="placeWorkerInjured" />
                    </Grid>
                    <Grid container>
                      <Grid size={1} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`specific`}
                                value={false}
                                control={control}
                              />
                            }
                            label={
                              <SoftBox display="flex" flexDirection="column" ml={0}>
                                <SoftTypography
                                  variant="caption"
                                  color="dark"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                  Especifico
                                </SoftTypography>
                              </SoftBox>
                            }
                          />
                        </SoftBox>
                      </Grid>
                      <Grid size={1} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`ct`}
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
                                  CT
                                </SoftTypography>
                              </SoftBox>
                            }
                          />
                        </SoftBox>
                      </Grid>
                      <Grid size={3} p={1} >
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                          >
                            Fecha  de lesion
                          </SoftTypography>
                        </SoftBox>
                        <FieldInput control={control} name="injuryDate" type="date" />
                      </Grid>
                      <Grid size={1} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`reported`}
                                value={false}
                                control={control}
                              />
                            }
                            label={
                              <SoftBox display="flex" flexDirection="column" ml={1}>
                                <SoftTypography
                                  variant="caption"
                                  color="dark"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                  Reporto
                                </SoftTypography>
                              </SoftBox>
                            }
                          />
                        </SoftBox>
                      </Grid>
                      <Grid size={1} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`verbal`}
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
                                  Verbal
                                </SoftTypography>
                              </SoftBox>
                            }
                          />
                        </SoftBox>
                      </Grid>
                      <Grid size={1} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`written`}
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
                                  Escrito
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
                            Fecha de  reporte
                          </SoftTypography>
                        </SoftBox>
                        <FieldInput control={control} name="reportingDate" type="date" />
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
                            A quien reporto
                          </SoftTypography>
                        </SoftBox>
                        <FieldInput control={control} name="whomReporting" />
                      </Grid>
                      <Grid size={3} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`goToDoctor`}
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
                                  Fue al doctor
                                </SoftTypography>
                              </SoftBox>
                            }
                          />
                        </SoftBox>
                      </Grid>
                      <Grid size={3} p={1}>
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                          >
                            Primera cita
                          </SoftTypography>
                        </SoftBox>
                        <FieldInput control={control} name="firstDate" type="date" />
                      </Grid>
                      <Grid size={3} p={1}>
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
                            Horario en que le pueden llamar y que dia descansa
                          </SoftTypography>
                        </SoftBox>
                        <FieldInput control={control} name="callingHours" />
                      </Grid>
                      <Grid size={5} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" >
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`claimCompensation`}
                                value={false}
                                control={control}
                              />
                            }
                            label={
                              <SoftBox display="flex" flexDirection="column" ml={1}>
                                <SoftTypography
                                  variant="caption"
                                  color="dark"
                                  fontWeight="bold"
                                  textTransform="capitalize"
                                >
                                  Esta de acuerdo en que es un reclamo de compensación al trabajador
                                </SoftTypography>
                              </SoftBox>
                            }
                          />
                        </SoftBox>
                      </Grid>
                      <Grid size={2} p={1}>
                        <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                          <FormControlLabel
                            control={
                              <FieldSwitch
                                name={`hasLawyer`}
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
                      <Grid size={2} p={1}>
                        <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                          <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                          >
                            Nombre del abogado
                          </SoftTypography>
                        </SoftBox>
                        <FieldInput control={control} name="nameLawyer" />
                      </Grid>
                    </Grid>
                    <Grid size={3} p={1}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Cuanto tiene el abogado
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput control={control} name="timeLawyer" />
                    </Grid>
                    <Grid size={2} p={1}>
                      <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%" width="100%">
                        <FormControlLabel
                          control={
                            <FieldSwitch
                              name={`claimWcAa`}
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
                                Algún Reclamo de WC  o AA
                              </SoftTypography>
                            </SoftBox>
                          }
                        />
                      </SoftBox>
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
                        <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/WC`}>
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
          </form>
        </Grid>
        <Grid size={3} p={1}>
          <Card>
            <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
              <SoftBox>
                <SoftTypography variant="h5" fontWeight="bold">Archivos adjuntos</SoftTypography>
                <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
              </SoftBox>
            </SoftBox>
            <TableContainer sx={{ boxShadow: "none" }}>
              <Table>
                <SoftBox component="thead">
                  <TableRow>
                    <HeadCell width={'auto'}>Nombre</HeadCell>
                    <HeadCell width={'auto'}>{' '}</HeadCell>
                  </TableRow>
                </SoftBox>
                <TableBody>
                  {
                    wc.files != null && wc.files.map((file, index) => (
                      <TableRow key={index}>
                        <TableCell
                          width="auto"
                        >
                          {file}
                        </TableCell>
                        <TableCell>
                          <Tooltip title="Eliminar" onClick={() => deleteFile(file)}>
                            <SoftButton color="error" variant="contained" size="small" iconOnly>
                              <DeleteIcon />
                            </SoftButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))
                  }
                </TableBody>
              </Table>
            </TableContainer>
            <SoftBox p={3}>
              {
                wc.files != null && wc.files.length > 0 && (
                  <SoftButton color="success" type="button" onClick={downloadFile} fullWidth>
                    <DownloadIcon />
                    Descargar Archivos
                  </SoftButton>
                )
              }
            </SoftBox>
          </Card>
        </Grid>
      </Grid>
    </SoftBox>
  );
}
export default Page;
