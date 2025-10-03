'use client';
import React, { Fragment, useEffect, useState, useTransition } from 'react';
import { useParams, useRouter } from 'next/navigation'
import { Controller, SubmitHandler, useFieldArray, useForm } from "react-hook-form";

// @mui material components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from '@mui/material/Grid2';
import Divider from "@mui/material/Divider";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// Soft UI Dashboard PRO React components
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import SoftBox from "@/components/SoftBox";
import SoftSelect from '@/components/SoftSelect';
import SoftAvatar from '@/components/SoftAvatar';
import FieldInput from '@/components/Fields/FieldInput';

import { CircularProgress, Fade, Grow, Skeleton } from '@mui/material';

import { User, Role, Company, Country, PhoneNumber } from '@/models';

import PhoneNumbers from '@/components/pages/usuarios/phoneNumbers';
import Fetch from '@/tools/fetch';
import { toast, Toaster } from 'sonner';
import SoftAlert from '@/components/SoftAlert';
import PasswordForm from '@/components/pages/usuarios/PasswordForm';
import { AssignedPhoneNumbers } from '@/models/User';

interface EditUserProps {
    params : { username: string }
}
const EditarUsuarioPage = () => {
    const params = useParams();
    const router = useRouter();
    const [ phoneNumber, setPhoneNumber ]= useState<PhoneNumber[]>([]);
    const [ companies, setCompanies ]= useState<Company[]>([]);
    const [ countries, setCountries ]= useState<Country[]>([]);
    const [ roles, setRoles ]= useState<Role[]>([]);
    const [ loadingPhoneNumber, setLoadingPhoneNumber ]= useState<boolean>(false);
    const [ loading, setLoading ]= useState<boolean>(false);
    const [ saving, setSaving ]= useState<boolean>(false);
    const [ savingPhoneNumber, setSavingPhoneNumber ]= useState<boolean>(false);
    
    const [ user, setUser ]= useState<User>({
        id: "",
        company: null,
        bgColor: "info",
        username: "",
        password: "",
        name: "",
        lastName: "",
        workstation: "",
        dial: "",
        number: "",
        role: null,
        assignedPhoneNumbers:null,
        creationOn: new Date(),
        creationBy:""
    });
    const { control: controlUser, watch, handleSubmit: handleSubmitUserForm, formState: { errors: errorUserForm } } = useForm<User >({
        defaultValues: user,
        values: user
    });
    
    const onSubmitUpdateInfo : SubmitHandler<User> = async (data) => {
        setSaving(true);
        Fetch({url:`/api/Users/Update`, body: JSON.stringify(data), method: 'POST'}).then(async (response)=>{
            if(response.ok)
            {                
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                      <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                      <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
                    </SoftBox>
                );
            }
            else 
            {
                toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                        <SoftTypography  variant="caption">Hubo un error al actualizar el usuario</SoftTypography>
                    </SoftBox>
                  );
            }
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>{
            setSaving(false);
        });
    }
    const onSubmitUpdatePhoneNumbers : SubmitHandler<User>=  async (data: User) => {
        setSavingPhoneNumber(true);        
        const access = ((data.assignedPhoneNumbers??[] ) as AssignedPhoneNumbers[]).filter(x => x.id !== '');
        const uniqueArray = access.reduce((acc: AssignedPhoneNumbers[], current) => {
            if (!acc.some(item => item.id === current.id)) {
              acc.push(current);
            }
            return acc;
          }, []);
        data.assignedPhoneNumbers=uniqueArray;
        Fetch({url:`/api/Users/UpdatePhoneNumber`, body: JSON.stringify(data), method: 'POST'}).then(async (response)=>{
            if(response.ok)
            {                
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                      <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                      <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
                    </SoftBox>
                  );
            }
            else 
            {
                toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                        <SoftTypography  variant="caption">Hubo un error al actualizar los teléfonos</SoftTypography>
                    </SoftBox>
                  );
            }
        }).catch((error)=>{
            toast.error(
                <SoftBox p={1} display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold"  variant="caption">Error</SoftTypography>
                    <SoftTypography  variant="caption">Hubo un error al actualizar los teléfonos</SoftTypography>
                </SoftBox>
              );
        }).finally(()=>{
            setSavingPhoneNumber(false);
        });
    }

    
    const handleCompanyChange = (id: string)=>{
        setLoadingPhoneNumber(true);
        Fetch({url:`/api/PhoneNumbers/Companies/${id}`}).then(async (data)=>{
            if(data.ok){
                let response = await data.json();                
                setPhoneNumber(response);
            }
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>{
            setLoadingPhoneNumber(false);
        });
    }
    useEffect(()=>{
        Fetch({url:`/api/Companies/All`}).then(async (data)=>{
            if(data.ok){
                let response = await data.json();                
                setCompanies(response);
            }
            
        }).catch((error)=>{
            console.log(error);
        });
        Fetch({url:`/api/Roles/All`}).then(async (data)=>{
            if(data.ok){
                let response = await data.json();                
                setRoles(response);
            }
        }).catch((error)=>{
            console.log(error);
        });
        Fetch({url:`/api/Countries/All`}).then(async (data)=>{
            if(data.ok){
                let response = await data.json();                
                setCountries(response);
            }
        }).catch((error)=>{
            console.log(error);
        });
        
    },[])
    useEffect(()=>{
        Fetch({url:`/api/Users/${params.username}`}).then(async (data)=>{
            if(data.ok){
                let response : User = await data.json();
                const newArray = response?.assignedPhoneNumbers?.map(({ phoneNumber, ...rest }) => rest);
                response.assignedPhoneNumbers = newArray as any;
                setUser(response);
                console.log(response);
                if(response.company!=null){
                    handleCompanyChange(response.company!.id);
                }
            }
        });
    },[params.username]);
    return (
        <SoftBox pt={3} pb={3}>  
            <Toaster richColors />          
            <Grid  container spacing={2}>
                {
                    watch().role?.name!=="Administrador" && (
                        <Grid size={{xs:12, md:3}}>
                            <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmitUserForm(onSubmitUpdatePhoneNumbers)}>
                                <Grow in={watch().role?.name!=="Administrador"}>
                                    <Card>
                                        <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">                                
                                            <SoftTypography variant="h6" fontWeight="bold" >Números Asignados</SoftTypography>
                                        </SoftBox>
                                        <CardContent style={{"maxHeight":"300px", "overflow":"auto"}}>
                                            <Grid container>                                    
                                                {
                                                    !loadingPhoneNumber && phoneNumber.map((item, index)=>(     

                                                        <PhoneNumbers 
                                                            key={index} 
                                                            control={controlUser} 
                                                            index={index} 
                                                            phoneNumber={item} 
                                                            checked={watch(`assignedPhoneNumbers`)?.find(x=>x.id==item.id)!= undefined}

                                                        />
                                                    ))                                            
                                                }
                                                {
                                                    loadingPhoneNumber &&  [...new Array(7)].map((item, index)=>(
                                                        <Grid container size={12} key={index}>
                                                            <Grid size={2} p={1}>
                                                                <SoftBox display="flex" alignItems="center" justifyContent="center">
                                                                    <Skeleton variant='rounded' width={20} height={20}/>
                                                                </SoftBox>
                                                            </Grid>
                                                            <Grid size={6} style={{paddingBottom: '7px', paddingTop: '7px'}}>
                                                                <SoftBox display="flex" alignItems="center" justifyContent="center" flexDirection={"column"}>
                                                                    <Skeleton variant='rounded' width={'90%'} height={10}/><br/>
                                                                    <Skeleton variant='rounded' width={'90%'} height={8}/>
                                                                </SoftBox>
                                                            </Grid>                                                    
                                                        </Grid> 
                                                    ))
                                                }                                  
                                            </Grid>
                                        </CardContent>
                                        <SoftBox p={3} width="100%" display="flex" justifyContent="end">
                                            <SoftButton color='info' variant='contained' type="submit" size='small'>
                                                <Fade in={savingPhoneNumber}>
                                                    <CircularProgress color="inherit" size={"20px"} />
                                                </Fade>                               
                                                {
                                                    !savingPhoneNumber && (
                                                        <SaveIcon/>
                                                    )
                                                }
                                                &nbsp;&nbsp;                                
                                                Actualizar
                                            </SoftButton>
                                        </SoftBox>
                                    </Card>
                                </Grow>
                            </SoftBox>
                        </Grid>
                    )
                }
                <Grid size={{xs:12, md:watch().role?.name!=="Administrador" ? 9 : 12}}>
                    <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmitUserForm(onSubmitUpdateInfo)}>
                        <Grow in>
                            <Card>
                                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                                    <SoftBox>
                                        <SoftTypography variant="h6" fontWeight="bold">Información Básica</SoftTypography>                                    
                                    </SoftBox>                                
                                </SoftBox>
                                <CardContent>
                                    <Grid container spacing={2}>
                                        <Grid size={{xs:12, md:6}}>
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
                                            <FieldInput name="name" control={controlUser} placeholder={"Nombre(s)"}/>
                                        </Grid>
                                        <Grid size={{xs:12, md:6}}>
                                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                <SoftTypography
                                                    component="label"
                                                    variant="caption"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"
                                                >
                                                    Apellido(s)
                                                </SoftTypography>
                                            </SoftBox>
                                            <FieldInput name="lastName" control={controlUser} placeholder={"Apellido(s)"}/>
                                        </Grid>
                                        <Grid size={3}>
                                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                <SoftTypography
                                                    component="label"
                                                    variant="caption"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"
                                                >
                                                    Correo Electrónico
                                                </SoftTypography>
                                            </SoftBox>
                                            <FieldInput name="username" control={controlUser} placeholder={"Correo Electrónico"}/>
                                        </Grid>
                                        <Grid size={3}>
                                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                <SoftTypography
                                                    component="label"
                                                    variant="caption"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"
                                                >
                                                    Puesto
                                                </SoftTypography>
                                            </SoftBox>
                                            <FieldInput name="workstation" control={controlUser} placeholder={"Puesto"}/>
                                        </Grid>
                                        <Grid size={3}>
                                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                <SoftTypography
                                                    component="label"
                                                    variant="caption"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"
                                                >
                                                    Lada
                                                </SoftTypography>
                                            </SoftBox>
                                            <Controller 
                                                name="dial"
                                                control={controlUser}
                                                render={ 
                                                    ({field: { value, onChange }})=>(
                                                        <SoftSelect
                                                            placeholder="Lada"
                                                            type="text"
                                                            defaultValue={countries.filter(x=>x.dial==value) }
                                                            value={countries.filter(x=>x.dial==value)}
                                                            options={countries}
                                                            onChange={(e:Country)=>onChange(e.dial)}
                                                            getOptionLabel={(option: Country) => ( 
                                                                <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                                                    <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/img/flags/${option.fifa}.png`} size="xs" alt={option.fifa} variant="rounded" />
                                                                    <SoftTypography variant="caption" verticalAlign="middle">{` +${option.dial}`}</SoftTypography>
                                                                </SoftBox> 
                                                            )}
                                                        />
                                                    )
                                                }
                                            />
                                        </Grid>
                                        <Grid size={3}>
                                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                <SoftTypography
                                                    component="label"
                                                    variant="caption"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"options
                                                >
                                                    Numero de teléfono
                                                </SoftTypography>
                                            </SoftBox>
                                            <FieldInput name="number" control={controlUser} placeholder={"Numero de teléfono"}/>
                                        </Grid>
                                        <Grid size={4}>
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
                                            
                                            <Controller 
                                                name="company"
                                                control={controlUser}
                                                render={ 
                                                    ({field: { value, onChange }})=>(
                                                        <SoftSelect
                                                            placeholder="Compañía"
                                                            type="text"
                                                            defaultValue={value }
                                                            value={value}
                                                            options={companies}
                                                            onChange={ (e:Company) => {
                                                                onChange(e);
                                                                handleCompanyChange(e.id);
                                                            }}
                                                            getOptionValue={(option: Company) => option}
                                                            getOptionLabel={(option: Company) => ( 
                                                                <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                                                    { option.logo && <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/Companies/${option.id}/logo/${option.logo}`} size="xs" alt={"USA"} variant="rounded" /> }
                                                                    <SoftTypography variant="caption" verticalAlign="middle">&nbsp;{option.name}</SoftTypography>                                                                
                                                                </SoftBox> 
                                                            )}
                                                        />
                                                    )
                                                }
                                            />
                                        </Grid>
                                        <Grid size={8}>
                                            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                <SoftTypography
                                                    component="label"
                                                    variant="caption"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"
                                                >
                                                    Rol
                                                </SoftTypography>
                                            </SoftBox>
                                            <Controller 
                                                name="role"
                                                control={controlUser}
                                                render={ 
                                                    ({field: { value, onChange }})=>(
                                                        <SoftSelect
                                                            placeholder="Roles"
                                                            type="text"
                                                            defaultValue={value }
                                                            value={value}
                                                            options={roles}
                                                            onChange={(e:Role)=>onChange(e)}
                                                            getOptionValue={(option: Role) => option}
                                                            getOptionLabel={(option: Role) => ( option.name)}
                                                        />
                                                    )
                                                }
                                            />
                                        </Grid>
                                        <Grid size={6} offset={6}>
                                            <SoftBox width="100%" display="flex" justifyContent="end">
                                                <SoftButton color='info' variant='contained' type="submit" size='small'>
                                                    <Fade in={saving}>
                                                        <CircularProgress color="inherit" size={"20px"} />
                                                    </Fade>                               
                                                    {
                                                        !saving && (
                                                            <SaveIcon/>
                                                        )
                                                    }
                                                    &nbsp;&nbsp;                                
                                                    Actualizar
                                                </SoftButton>
                                            </SoftBox>                                            
                                        </Grid>
                                    </Grid>                                    
                                </CardContent>
                            </Card>
                        </Grow>
                    </SoftBox>
                </Grid>
                <Grid size={6}>
                    <Grow in>
                        <div>
                            <PasswordForm user={user}/>
                        </div>
                    </Grow>
                </Grid>
                <Grid size={6}>
                    <SoftBox mb={3}>
                        <Grow in>
                            <Card>
                                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                                    <SoftBox>
                                        <SoftTypography variant="h6" fontWeight="bold">Requisitos de la contraseña</SoftTypography>   
                                        <SoftTypography variant="button" fontWeight="regular" color="text">Siga esta guía para obtener una contraseña segura:</SoftTypography>                         
                                    </SoftBox>                        
                                </SoftBox>
                                <SoftBox px={6} pb={3} lineHeight={1}>
                                    <ul>
                                        <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Al menos 6 caracteres</SoftTypography></li>
                                        <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Al menos un número</SoftTypography></li>
                                        <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Al menos un carácter especial</SoftTypography></li>
                                        <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Cámbiala a menudo</SoftTypography></li>
                                    </ul>
                                </SoftBox>
                            </Card>
                        </Grow>
                    </SoftBox>
                    <SoftBox mt={3} width="100%" display="flex" justifyContent="end">
                        <SoftButton color='dark' variant="contained" onClick={ () => { router.push('/Usuarios')}} size='small'>
                            <ArrowBackIcon/>&nbsp;
                            Atrás
                        </SoftButton>                           
                    </SoftBox>
                </Grid>
            </Grid>
        </SoftBox>
    );
};

export default EditarUsuarioPage;
