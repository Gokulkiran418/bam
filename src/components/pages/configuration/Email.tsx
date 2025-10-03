import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import Card from "@mui/material/Card";
//icons
import SaveIcon from '@mui/icons-material/Save';
import EmailIcon from '@mui/icons-material/Email';
import  Grow from "@mui/material/Grow";
import { useForm } from "react-hook-form";
import FieldInput from "@/components/Fields/FieldInput";
import Grid from "@mui/material/Grid";
import SoftButton from "@/components/SoftButton";
const Email = () => {
    const { control, handleSubmit, formState: { errors } } = useForm<any>({
        //defaultValues: form,
        //values: form,
        //resolver: valibotResolver(schema),
    });
    const onSubmit = async (data: any) => {

    }
    return (
        <Grow in>
            <Card>
                <SoftBox p={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                    <SoftBox
                        display="flex"
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", sm: "center" }}
                        flexDirection={{ xs: "column", sm: "row" }}
                    >
                        <SoftBox display="flex" alignItems="center" mb={2}>
                            <EmailIcon fontSize="large"/>
                            <SoftBox ml={2} lineHeight={0}>
                                <SoftTypography variant="h5" fontWeight="bold">
                                    Correo Electrónico
                              </SoftTypography>
                                <SoftTypography variant="button" color="text" fontWeight="regular">
                                    configuración
                                </SoftTypography>
                            </SoftBox>
                        </SoftBox>
                    </SoftBox>
                    <Grid container>
                        <Grid md={12}>
                            <SoftBox
                                bgColor="grey-100"
                                borderRadius="lg"
                                display="flex"
                                justifyContent="space-between"
                                alignItems={{ xs: "flex-start", sm: "center" }}
                                flexDirection={{ xs: "column", sm: "row" }}
                                my={1}
                                py={1}
                                pl={{ xs: 1, sm: 2 }}
                                pr={1}
                            >
                                <SoftTypography variant="button" fontWeight="medium" color="text">
                                    Correo Electrónico
                                </SoftTypography>
                                <SoftBox width={{ xs: "100%", sm: "65%", md: "65%" }} mt={{ xs: 1, sm: 0 }}>
                                    <FieldInput control={control} name="email" size="small"/>
                                </SoftBox>
                            </SoftBox>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid md={12}>
                            <SoftBox
                                bgColor="grey-100"
                                borderRadius="lg"
                                display="flex"
                                justifyContent="space-between"
                                alignItems={{ xs: "flex-start", sm: "center" }}
                                flexDirection={{ xs: "column", sm: "row" }}
                                my={1}
                                py={1}
                                pl={{ xs: 1, sm: 2 }}
                                pr={1}
                            >
                                <SoftTypography variant="button" fontWeight="medium" color="text">
                                    Contraseña
                                </SoftTypography>
                                <SoftBox width={{ xs: "100%", sm: "65%", md: "65%" }} mt={{ xs: 1, sm: 0 }}>
                                    <FieldInput control={control} name="password" size="small"/>
                                </SoftBox>
                            </SoftBox>
                        </Grid>
                    </Grid>
                    <SoftBox mt={3} width="100%" display="flex" justifyContent="end">
                        <SoftButton color={'info'} variant='contained' type="submit" size="small">
                            <SaveIcon/>
                            &nbsp;&nbsp;
                            Guardar
                        </SoftButton>
                    </SoftBox>
                </SoftBox>
            </Card>
        </Grow>
    );
};
export default Email;