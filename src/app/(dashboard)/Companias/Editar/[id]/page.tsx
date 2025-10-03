'use client'
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ColumnDef, SortingState } from '@tanstack/react-table';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation'
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// Soft UI components
import FieldInput from '@/components/Fields/FieldInput';
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import SoftButton from '@/components/SoftButton';
import useSoftUIStore from '@/store/softUIStore';
//Mui components
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Fade from '@mui/material/Fade';
import CircularProgress from '@mui/material/CircularProgress';
import FieldInputFile from '@/components/Fields/FieldInputFile';
import Fetch from '@/tools/fetch';
import Swal from 'sweetalert2';
import { toast } from 'sonner';
import SoftAvatar from '@/components/SoftAvatar';
import useFilePreview from '@/tools/useFilePreview';
import { Company } from '@/models';

type CompanyFormData = {
    name: string;
    files: File[];
};
interface EditProps {
    params : { id: string }
}
const Edit = () => {
    const params = useParams();
    const router = useRouter();
    const { sidenavColor } = useSoftUIStore();
    const [ loading, setLoading ] = useState(false);
    const [ company, setCompany ] = useState<Company>({
        id: '',
        name: '',
        logo: '',
        creationBy:'',
        creationOn: new Date(),
        active: true, // Add the missing 'active' property
    });
    const { handleSubmit, control, watch, formState: { errors }  } = useForm<CompanyFormData>(
        {
            defaultValues:{
                name: company.name,
                files: []
            },
            values:{
                name: company.name,
                files: []
            }
        }
    );
    const newSwal = Swal.mixin({
        customClass: {
          confirmButton: "button button-success",
          cancelButton: "button button-error",
        },
        buttonsStyling: false,
    });
    const { "0": files } = watch(["files"]);
    const [filePreview] = useFilePreview(files);
    const onSubmit = (data: CompanyFormData) => {
        console.log(data);
        setLoading(true);
        var formData = new FormData();
        if(data.files.length > 0)
            formData.append('postedFile', data.files[0]);
        Fetch({url:`/api/Companies/Update?name=${data.name}&id=${company.id}&logo=${company.logo? company.logo:''}`, method:'POST', body:formData, contentType: false}).then((response)=>{
            if(response.ok){
                newSwal.fire("Listo!", "Se ha guardado correctamente", "success");
                router.push('/Companias')
            }else{
                toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                        <SoftTypography  variant="caption">Hubo un error al guardar</SoftTypography>
                    </SoftBox>
                );
            }
        }).catch((error)=>{
            toast.error(
                <SoftBox p={1} display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                    <SoftTypography  variant="caption">Hubo un error al guardar</SoftTypography>
                </SoftBox>
            );
        }).finally(()=>{
            setLoading(false);
        });
    };
    useEffect(()=>{
        Fetch({url:`/api/Companies/${params.id}`}).then(async (response)=>{
            if(response.ok){
                const result = await response.json();
                setCompany(result);
            }
        })
    },[params.id]);
    return (
        <SoftBox pt={3} pb={3}>            
            <SoftBox mb={3} role="form" component="form" onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>                       
                            <SoftTypography variant="h5" fontWeight="bold">Nueva compañía</SoftTypography>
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
                                        Nombre(s)
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="name"/>
                            </Grid>
                            <Grid md={8} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Logo
                                    </SoftTypography>
                                </SoftBox>
                                {
                                    company.logo && (
                                        <>
                                            <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/${company.logo}`} variant="square" size='xxl' />
                                            <SoftButton color={'error'} size={"small"} variant={"contained"}  onClick={()=>{ setCompany({...company, logo: null})}}>
                                                Quitar
                                            </SoftButton>
                                        </>
                                    )
                                }
                                {
                                    filePreview && (
                                        <>
                                            <SoftAvatar src={filePreview} variant="square" size='xxl' />
                                            <Controller
                                                name="files"
                                                control={control}
                                                render={ 
                                                    ({field: { value, onChange }})=>(
                                                        <SoftButton color={'error'} size={"small"} variant={"contained"}  onClick={()=>{onChange(null)}}>
                                                            Quitar
                                                        </SoftButton>
                                                    )
                                                }
                                            />
                                            
                                        </>
                                        
                                    )
                                }
                                {
                                    filePreview === null && company.logo === null && (
                                        <FieldInputFile control={control} name="files"/>
                                    )
                                }
                                
                            </Grid>
                            <Grid md={12} p={1}>
                                <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                    <SoftButton color='dark' variant="contained" component={Link} href={`/Companias`}>
                                        <ArrowBackIcon/>&nbsp;
                                        Atrás
                                    </SoftButton>
                                    <SoftButton color='info' variant='contained' type="submit">
                                        <Fade in={loading}>
                                            <CircularProgress color="inherit" size={"20px"} />
                                        </Fade>                               
                                        {
                                            !loading && (
                                                <SaveIcon/>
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
};

export default Edit;