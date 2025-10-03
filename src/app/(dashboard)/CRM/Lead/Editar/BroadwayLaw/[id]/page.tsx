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
import DeleteIcon from '@mui/icons-material/Delete';
import FieldInput from "@/components/Fields/FieldInput";
import { useForm, Controller } from "react-hook-form";
import { Lead } from "@/models";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import FieldCheckbox from "@/components/Fields/FieldCheckbox";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import SoftSelect from "@/components/SoftSelect";
import { State } from "@/models/State";
import { Toaster, toast } from "sonner";
interface PageProps {
  params: { id: string }
}

const Page = () => {
  const params = useParams();

  const [ saving, setSaving ] = useState(false);
  const [ loading, setLoading ] = useState(false);
  const [ states, setStates ] = useState<State[]>([]);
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
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<Lead & { postedFile: File[] }>({
    defaultValues: lead,
    values: lead
  });
  const onSubmit = async (data: Lead & { postedFile: File[] }) => {
    setSaving(true);
    const body = JSON.stringify(data);
    const formData = new FormData();
    const files: string[] = [];
    if(data.postedFile !== null && data.postedFile !== undefined && data.postedFile.length>0){
      for (var i = 0; i < data.postedFile.length; i++) {
        formData.append(`postedFile[${i}]`, data.postedFile[i]);
        files.push(data.postedFile[i].name);
      }
    }
    Fetch({ url: '/api/Lead/Update', method: 'POST', body }).then(async (res) => {
      if (res.ok) {
        const wc: Lead = await res.json();
        if(data.postedFile !== null && data.postedFile !== undefined && data.postedFile.length>0){
          Fetch({ url: `/api/Lead/Upload/Add/${wc.id}`, method: 'POST', body: formData, contentType: false }).then((resFiles) => {
            if (resFiles.ok) {
              if (lead.files != null){
                lead.files.push(...files);
              }
              else {
                lead.files = files;
              }
              setLead({ ...lead, postedFile: [] });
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
                    <SoftTypography  variant="caption">Hubo un error al subir el archivo</SoftTypography>
                </SoftBox>
              );
            }
          }).finally(() => {
          });
        } 
        else {
          toast.success(
            <SoftBox p={1} display="flex" flexDirection="column">
              <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
              <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
            </SoftBox>
          );
        }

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
  const downloadFile = () => {
    window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/Lead/Download/${lead.id}`, '_blank', 'noopener,noreferrer');
  }
  const deleteFile = (name: string) => {
    Fetch({ url: `/api/Lead/File/Delete/${lead.id}?fileName=${name}`, method: 'POST' }).then((res) => {
      if (res.ok) {
        setLead({ ...lead, files: lead.files?.filter(x => x != name) ?? [] });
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
  useEffect(() => {
    setLoading(true);
    if (params.id != undefined && params.id != "") {
      Fetch({ url: `/api/Lead/${params.id}` }).then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          if (data.birthDate != null)
            data.birthDate = dateFormat(data.birthDate);
          if (data.incidentDate != null)
            data.incidentDate = dateFormat(data.incidentDate);
          setLead(data);
        }
      });
    }    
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
      <Grid container spacing={2}>
        <Grid size={9} p={1}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <SoftBox mb={3}>
              <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                  <SoftBox>
                    <SoftTypography variant="h5" fontWeight="bold">Editar Forma Lead - Broadway Lead</SoftTypography>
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
                    lead.files != null && lead.files.map((file, index) => (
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
                lead.files != null && lead.files.length > 0 && (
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
    </SoftBox >
  );
}
export default Page;
