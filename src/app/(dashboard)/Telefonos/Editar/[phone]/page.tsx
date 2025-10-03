'use client'
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ColumnDef, SortingState } from '@tanstack/react-table';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation'
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Telnyx from '@/examples/Icons/Telnyx';
import TwilioLogo from "@/assets/images/logos/twilio.svg";
// Soft UI components
import FieldInput from '@/components/Fields/FieldInput';
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import SoftButton from '@/components/SoftButton';
import useSoftUIStore from '@/store/softUIStore';
//Mui components
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid2';
import Fade from '@mui/material/Fade';
import CircularProgress from '@mui/material/CircularProgress';
import Fetch from '@/tools/fetch';
import Swal from 'sweetalert2';
import { toast } from 'sonner';
import SoftAvatar from '@/components/SoftAvatar';
import useFilePreview from '@/tools/useFilePreview';
import SoftSelect from '@/components/SoftSelect';
import { Company, Country, PhoneNumber } from '@/models';
import FieldCheckbox from '@/components/Fields/FieldCheckbox';
import FormControlLabel from '@mui/material/FormControlLabel';
interface EditProps {
    params : { phone: string }
}
const New = () => {
    const params = useParams();
    const router = useRouter();
    const { sidenavColor } = useSoftUIStore();
    const [ loading, setLoading ] = useState(false);
    const [ companies, setCompanies ]= useState<Company[]>([]);
    const [ countries, setCountries ]= useState<Country[]>([]);
    const [ phoneNumber, setPhoneNumber ]= useState<PhoneNumber>({
        id: '',
        companyId: '',
        phone: "",
        dial: '',
        name: "",
        massive: false,
        whatsapp: false,
        phoneId: '',
        origen: 'Telnyx',
        active: false,
        creationBy: "",
        creationOn: new Date(),
    });
    const { handleSubmit, control, watch, formState: { errors }  } = useForm<PhoneNumber>({
        defaultValues: phoneNumber,
        values: phoneNumber
    });
    const newSwal = Swal.mixin({
        customClass: {
          confirmButton: "button button-success",
          cancelButton: "button button-error",
        },
        buttonsStyling: false,
    });    
    
    const onSubmit = (data: PhoneNumber) => {
        setLoading(true);
        console.log('submit')
        console.log(data);
        Fetch({url:`/api/PhoneNumbers/Update`, method:'POST', body:JSON.stringify(data)}).then(async (response)=>{
            if(response.ok){
                newSwal.fire("Listo!", "Se ha guardado correctamente", "success");
                router.push('/Telefonos')
            }
            else{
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
    const origen=[
        {
            name: "Telnyx",
            logo: <Telnyx size={'22px'}/>
        },
        {
            name: "Twilio",
            logo: <SoftAvatar src={ TwilioLogo.src} size="xs" alt={"Twilio"} variant="rounded" />
        }
    ];
    useEffect(()=>{
        Fetch({url:`/api/Companies/All`}).then(async (data)=>{
            if(data.ok){
                let response = await data.json();                
                setCompanies(response);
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
    },[]);
    useEffect(()=>{        
        Fetch({url:`/api/PhoneNumbers/${params.phone}`}).then(async (data)=>{
            if(data.ok){
                let response = await data.json();                
                setPhoneNumber(response);
            }
            
        }).catch((error)=>{
            console.log(error);
        });
        
    },[params.phone]);
    return (
        <SoftBox pt={3} pb={3}>
            <form onSubmit={handleSubmit(onSubmit)}>                
                <SoftBox mb={3}>
                    <Card>
                        <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                            <SoftBox>                       
                                <SoftTypography variant="h5" fontWeight="bold">Editar Teléfono</SoftTypography>
                                <SoftTypography variant="button" fontWeight="regular" color="text"> Editar teléfono para enviar sms y whatsapp </SoftTypography>
                            </SoftBox>
                        </SoftBox>
                        <CardContent>
                            <Grid container spacing={2}>
                                <Grid  size={{xs:3,md:4}} p={1}>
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
                                        name="companyId"
                                        control={control}
                                        render={ 
                                            ({field: { value, onChange }})=>(
                                                <SoftSelect
                                                    placeholder="Compañía"
                                                    type="text"
                                                    defaultValue={companies.filter(x=>x.id==value) }
                                                    value={companies.filter(x=>x.id==value)}
                                                    options={companies}
                                                    onChange={ (e:Company) => {
                                                        onChange(e.id);
                                                    }}
                                                    getOptionValue={(option: Company) => { return option.id;}}
                                                    getOptionLabel={(option: Company) => ( 
                                                        <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                                            { option.logo && <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}${option.logo}`} size="xs" alt={"USA"} variant="rounded" /> }
                                                            <SoftTypography variant="caption" verticalAlign="middle">&nbsp;{option.name}</SoftTypography>
                                                        </SoftBox> 
                                                    ) 
                                                }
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
                                            Nombre
                                        </SoftTypography>
                                    </SoftBox>
                                    <FieldInput control={control} name="name"/>
                                </Grid>
                                <Grid size={2} p={1}>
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
                                        control={control}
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
                                <Grid size={3} p={1}>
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
                                <Grid size={2} p={1} ml={0.5}>
                                    {
                                         phoneNumber.id !=='' && (
                                            <FormControlLabel 
                                        control={
                                            <FieldCheckbox 
                                                control={control} 
                                                name="whatsapp" 
                                                value={true} 
                                                defaultValue={false} 
                                                checked={phoneNumber.whatsapp}/>
                                        } 
                                        label={
                                            <SoftTypography
                                                variant="caption"
                                                color="dark"
                                                fontWeight="bold"
                                                textTransform="capitalize"
                                            >
                                                Whatsapp
                                            </SoftTypography>
                                        }
                                    />
                                         )
                                    }
                                    
                                </Grid>
                                <Grid size={2} p={1} ml={0.5}>
                                    {
                                        phoneNumber.id !=='' && (
                                            <FormControlLabel 
                                        control={
                                            <FieldCheckbox 
                                                control={control} 
                                                name="massive" 
                                                value={true} 
                                                defaultValue={false} 
                                                checked={phoneNumber.massive}
                                            />
                                        } 
                                        label={
                                            <SoftTypography
                                                variant="caption"
                                                color="dark"
                                                fontWeight="bold"
                                                textTransform="capitalize"
                                            >
                                                Masivo
                                            </SoftTypography>
                                        }
                                    />
                                        )
                                    }
                                    
                                </Grid>
                                <Grid size={2} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Origen
                                        </SoftTypography>
                                    </SoftBox>
                                    <Controller 
                                        name="origen"
                                        control={control}
                                        render={ 
                                            ({field: { value, onChange }})=>(
                                                <SoftSelect
                                                    placeholder="Origen"
                                                    type="text"
                                                    defaultValue={origen.filter(x=>x.name==value) }
                                                    value={origen.filter(x=>x.name==value)}
                                                    options={origen}
                                                    onChange={(e:{name: string, logo: React.ReactNode})=>onChange(e.name)}
                                                    getOptionLabel={(option: {name: string, logo: React.ReactNode}) => ( 
                                                        <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                                            {option.logo}
                                                            <SoftTypography variant="caption" verticalAlign="middle" ml={2}>{`${option.name}`}</SoftTypography>
                                                        </SoftBox> 
                                                    )}
                                                />
                                            )
                                        }
                                    />
                                </Grid>
                                <Grid size={12} p={1}>
                                    <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                        <SoftButton color='dark' variant="contained" component={Link} href={`/Telefonos`}>
                                            <ArrowBackIcon/>&nbsp;
                                            Atrás
                                        </SoftButton>
                                        <SoftButton color={'info'} variant='contained' type="submit">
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
            </form>
        </SoftBox>
    );
};

export default New;