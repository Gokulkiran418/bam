'use client';
import { useEffect, useState } from "react";
//Next
import { useParams, useRouter } from 'next/navigation'
import Link from "next/link";
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import FieldInput from "@/components/Fields/FieldInput";
import SoftAlert from "@/components/SoftAlert";
// Mui components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import Divider  from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import Table from "@mui/material/Table";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import HeadCell from "@/components/reactTable/HeadCell";
import Tooltip from "@mui/material/Tooltip";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import ErrorIcon from '@mui/icons-material/Error';
//My components
import { useForm } from "react-hook-form";
import { AA } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import Schema from "@/components/pages/crm/aa/Schema";
import TableContainer from "@mui/material/TableContainer";
interface PageProps {
    params: { id: string }
  }
const Page = () => {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [aa, setAa] = useState<AA & { postedFile: File[] }>();
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<AA & { postedFile: File[] }>({
    defaultValues: aa,
    values: aa
  });
  const onSubmit = async (data: AA & { postedFile: File[] }) => {
    setLoading(true);
    const body = JSON.stringify(data);
    const formData = new FormData();
    const files: string[] = [];
    for (var i = 0; i < data.postedFile.length; i++) {
      formData.append(`postedFile[${i}]`, data.postedFile[i]);
      files.push(data.postedFile[i].name);
    }
    Fetch({ url: '/api/AA/Update', method: 'POST', body }).then(async (res) => {
      if (res.ok) {
        const wc: AA = await res.json();
        Fetch({ url: `/api/AA/Upload/Add/${wc.id}`, method: 'POST', body: formData, contentType: false }).then((resFiles) => {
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
      setError(e.toString())
    }).finally(() => {
      setLoading(false);
    });

  }
  const downloadFile = () => {
    window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/AA/Download/${aa?.id}`, '_blank', 'noopener,noreferrer');
  }
  const deleteFile = (name: string) => {
    Fetch({ url: `/api/AA/File/Delete/${aa?.id}?fileName=${name}`, method: 'POST' }).then((res) => {
      if (res.ok) {
        setAa({ ...aa!, files: aa?.files?.filter(x => x != name) ?? [] });
      }
    });
  }
  const dateFormat = (date: string) => {
    const newDate = new Date(date);
    const year = newDate.getFullYear();
    const month = newDate.getMonth() + 1 < 10 ? `0${newDate.getMonth() + 1}` : newDate.getMonth() + 1;
    const day = newDate.getDate() < 10 ? `0${newDate.getDate()}` : newDate.getDate();
    return `${year}-${month}-${day}`;
  }
  useEffect(() => {
    if (params.id != undefined && params.id != "") {
      Fetch({ url: `/api/aa/${params.id}` }).then(async (response) => {
        if (response.ok) {
          const data : AA = await response.json();
          if (data.birthDate != null)
            data.birthDate = dateFormat(data.birthDate);
          if (data.passengerBirthdate != null)
            data.passengerBirthdate = dateFormat(data.passengerBirthdate);
          if (data.firstDate != null)
            data.firstDate = dateFormat(data.firstDate);
          if (data.lastDate != null)
            data.lastDate = dateFormat(data.lastDate);
          setAa(data as any);
        }
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <SoftBox pt={3} pb={3}>
      <Grid container>
        <Grid size={9} p={1}>
          <form onSubmit={handleSubmit(onSubmit)}>
              <SoftBox mb={3}>
                  <Card>
                      <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                          <SoftBox>
                              <SoftTypography variant="h5" fontWeight="bold">Editar Forma AA</SoftTypography>
                              <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                          </SoftBox>
                      </SoftBox>
                      <CardContent>
                          <Grid container>
                              {
                                  Schema(control).map((field, index) => {
                                      if(field.type === 'input')
                                      {
                                          return (
                                              <Grid size={{xs:12, md:field.grid!.md}} p={1} key={index}>
                                                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                    <SoftTypography
                                                      component="label"
                                                      variant="caption"
                                                      fontWeight="bold"
                                                      textTransform="capitalize"
                                                    >
                                                      {field.label}
                                                    </SoftTypography>
                                                  </SoftBox>
                                                  <FieldInput {...field.input! as any} />
                                              </Grid>
                                          )
                                      }
                                      if(field.type==="switch")
                                      {
                                          return (
                                              <Grid  key={index} size={field.grid?.md}>
                                                  <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                                                      <FormControlLabel
                                                          control={
                                                            <FieldSwitch
                                                              {...field.input! as any}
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
                                                                {field.label}
                                                              </SoftTypography>
                                                            </SoftBox>
                                                          }
                                                      />
                                                  </SoftBox>
                                              </Grid>
                                          );
                                      }
                                      if(field.type==="file")
                                      {
                                          return (
                                              <Grid size={{ xs:12, md:field.grid!.md }} p={1} key={index}>
                                                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                    <SoftTypography
                                                      component="label"
                                                      variant="caption"
                                                      fontWeight="bold"
                                                      textTransform="capitalize"
                                                    >
                                                      {field.label}
                                                    </SoftTypography>
                                                  </SoftBox>
                                                  <FieldInputFile {...field.input! as any} />
                                              </Grid>
                                          );
                                      }
                                      if(field.type === 'title')
                                      {
                                          return (                                
                                              <Grid size={12} p={1} key={index}>
                                                  <SoftTypography variant="h6" fontWeight="bold">{field.label}</SoftTypography>
                                              </Grid>
                                          )
                                      }
                                      if(field.type === 'divider')
                                      {
                                          return (
                                              <Grid size={12} p={1} key={index}>
                                                  <Divider />
                                              </Grid>
                                          )
                                      }
                                  })
                              }
                          </Grid>
                          <Grid container>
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
                                      <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/AA`}>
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
                    aa?.files != null && aa.files.map((file, index) => (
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
                aa?.files != null && aa.files.length > 0 && (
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