//Soft UI 
import FieldInput from "@/components/Fields/FieldInput";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import { User } from "@/models";
import Fetch from "@/tools/fetch";
//MUI components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
// Icons MUI
import SaveIcon from '@mui/icons-material/Save';
interface PasswordForm {
    password: string;
    passwordConfirmation: string;

}
const PasswordForm = ({user}:{user: User}) => {
    const [ savingPassword, setSavingPassword ]= useState<boolean>(false);
    const { control, reset, handleSubmit, formState: { errors } } = useForm<PasswordForm>({
        defaultValues: { password: "", passwordConfirmation: ""},
        values: { password: "", passwordConfirmation: ""}
    });
    const onSubmitUpdatePassword : SubmitHandler<PasswordForm> = async (data) => {   
        setSavingPassword(true);     
        Fetch({url:`/api/Users/UpdatePassword`, body: JSON.stringify({id: user.id, password: data.password}), method:"POST"}).then(async (data)=>{
            if(data.ok){
                reset();
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                        <SoftTypography  variant="caption">Se actualizo la contraseña correctamente </SoftTypography>
                    </SoftBox>
                );
                return;
            }
            toast.error(<SoftBox p={1} m={1}>Hubo un error al actualizar la contraseña.</SoftBox>);    
        }).catch((error)=>{
            console.log(error);
            toast.error(<SoftBox  p={1} m={1}>Hubo un error al actualizar la contraseña.</SoftBox>);    
        }).finally(()=>{
            setSavingPassword(false);
        });
    }
    return( 
        <SoftBox mb={3}  component="form" role="form" onSubmit={handleSubmit(onSubmitUpdatePassword)}>
            <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                    <SoftBox>
                        <SoftTypography variant="h6" fontWeight="bold">Contraseña</SoftTypography>
                        <SoftTypography variant="button" fontWeight="regular" color="text">Ambas contraseñas tienen que coincidir.</SoftTypography>
                    </SoftBox>                        
                </SoftBox>
                <CardContent >
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                        >
                            Contraseña
                        </SoftTypography>
                    </SoftBox>
                    <FieldInput name="password" control={control} placeholder={"Contraseña"} type="password"/>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                        >
                            Confirmar la contraseña
                        </SoftTypography>
                    </SoftBox>
                    <FieldInput name="passwordConfirmation" control={control} placeholder={"Confirmar la contraseña"}  type="password"/>                                
                    <SoftBox mt={3} width="100%" display="flex" justifyContent="end">
                        <SoftButton color='info' variant='contained' type="submit" size='small'>
                            <Fade in={savingPassword}>
                                <CircularProgress color="inherit" size={"20px"} />
                            </Fade>                               
                            {
                                !savingPassword && (
                                    <SaveIcon/>
                                )
                            }
                            &nbsp;&nbsp;                                
                            Actualizar
                        </SoftButton>
                    </SoftBox>
                </CardContent>
            </Card>
        </SoftBox>
    );
}
export default PasswordForm;