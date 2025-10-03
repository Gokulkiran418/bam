'use client';
import { useState } from "react";
//Next
import { useRouter } from 'next/navigation'
import Link from "next/link";
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import FieldInputFile from "@/components/Fields/FieldInputFile";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import SoftAlert from "@/components/SoftAlert";
// Mui components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import Divider  from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ErrorIcon from '@mui/icons-material/Error';

import FieldInput from "@/components/Fields/FieldInput";
//My components
import { useForm } from "react-hook-form";
import { AA } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import Schema from "@/components/pages/crm/aa/Schema";
const Page = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError]=useState<string>();
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const { handleSubmit, control, formState: { errors } } = useForm<AA & { postedFile: File[] }>();
  const onSubmit = async (data: AA & { postedFile?: File[] }) => {
    setLoading(true);
    const body = JSON.stringify(data);
    
    Fetch({ url: '/api/AA/Insert', method: 'POST', body }).then(async (res) => {
        if (res.ok) {
            const aa: AA = await res.json();
            if(data.postedFile && data.postedFile.length>0) {
                const formData = new FormData();
                for (var i = 0; i < (data.postedFile!=undefined? data.postedFile.length:0); i++) {
                    formData.append(`postedFile[${i}]`, data.postedFile[i]);
                }
                Fetch({ url: `/api/AA/Upload/${aa.id}`, method: 'POST', body: formData, contentType: false }).then((resFiles) => {
                    if (resFiles.ok) {
                        console.log('Files uploaded');
                        router.push('/CRM/AA');
                    }
                })
            }
            else {
                router.push('/CRM/AA');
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
    console.log(data);
  }  
  return (
    <SoftBox pt={3} pb={3}>
        <form onSubmit={handleSubmit(onSubmit)}>
            <SoftBox mb={3}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Nueva Forma AA</SoftTypography>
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
                                            <Grid size={{xs:12, md:field.grid!.md }}  p={1} key={index}>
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
                                            <Grid  key={index} size={{md:field.grid?.md}}>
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
                                            <Grid size={{xs:12, md: field.grid?.md}} p={1} key={index}>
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
                                            <Grid size={{md:12}} p={1} key={index}>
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
    </SoftBox >
  );
}
export default Page;
