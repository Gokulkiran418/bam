import React, { useEffect, useState }  from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
// @mui material components
import Modal from '@mui/material/Modal';
import Grow from '@mui/material/Grow';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

// Soft UI Dashboard React components
import SoftAlert from "@/components/SoftAlert";
import SoftSelect from "@/components/SoftSelect";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import SoftBox from '@/components/SoftBox';
import SoftAvatar from '@/components/SoftAvatar';


import useSoftUIStore from '@/store/softUIStore';
import SaveIcon from '@mui/icons-material/Save';
import FieldInput from '@/components/Fields/FieldInput';
import Grid from '@mui/material/Grid';
import { Country } from '@/models';
import Fetch from '@/tools/fetch';
import Fade from '@mui/material/Fade';

interface PhoneModalProps {
    openModal: boolean;
    handleClose: (success?: boolean) => void;

}
interface FormBlackList {
    dial: string;
    phone: string;
}
const PhoneModal = ( { openModal, handleClose }: PhoneModalProps ) => {
    const { sidenavColor } = useSoftUIStore();
    const [ error, setError ] = useState<string| null>(null);
    const [ loading, setLoading ] = useState(false);
    const [ countries, setCountries] =   useState<Country[]>([]);
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormBlackList>();
    const style = {
        position: 'absolute',
        top: '35%',
        left: '35%',
        transform: 'translate(-50%, -50%)',
        width: 600,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: '10px',
    };
    const onSubmit : SubmitHandler<FormBlackList> = async (data) => {
        setLoading(true);
        Fetch({url: `/api/BlackList/Insert`,
            body: JSON.stringify({phone: `+${data.dial}${data.phone}`}), 
            method: 'POST',
        }).then(async (data)=>{
            if(data.ok){
                reset();
                handleClose(true);
                setError(null);
                
            }
            else
            {                
                setError('Hubo un error al insertar el teléfono');
            }
        }).catch((error)=>{            
            setError('Hubo un error al insertar el teléfono');
        }).finally(()=>{
            setLoading(false);
        });
    }
    useEffect(() => {
        Fetch({url:'/api/Countries/All'}).then(async (data)=>{
            if(data.ok){
                const response  = await data.json();
                console.log(response);
                setCountries(response)
            }
            console.log(data);
        });
    },[]);
    return (
        <Modal 
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={openModal}
            onClose={()=>{handleClose(); reset(); setError(null);}}
            closeAfterTransition
        >
            <Grow in={openModal}>
                <Box sx={style} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                    <SoftBox pb={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="h5">Agregar teléfono</SoftTypography>    
                    </SoftBox>
                    <Grid container spacing={2}>
                        <Grid md={2} p={.5}>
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
                                            getOptionValue={(option: Country) => { return option.id;}}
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
                        <Grid md={10} p={.5}>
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
                        <Grid md={12} p={.5} >
                            <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                                <SoftButton color={"secondary"} type="button" onClick={()=> {handleClose(); reset(); setError(null);}}>Cerrar</SoftButton>
                                <SoftButton color={sidenavColor} iconOnly={true} p={2} type="submit">                                      
                                    <Fade in={loading}>
                                        <CircularProgress color="inherit" size={"20px"} />
                                    </Fade>
                                    {
                                        !loading && (
                                            <SaveIcon/>
                                        )
                                    }
                                </SoftButton>
                            </SoftBox>
                        </Grid>
                        <Grid md={12} p={.5}>
                            {
                                error && (
                                    <SoftAlert color='error'>{error}</SoftAlert>
                                )
                            }
                        </Grid>
                    </Grid>
                </Box>
            </Grow>
        </Modal>
    );
}
export default PhoneModal;