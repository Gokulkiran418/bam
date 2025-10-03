'use client';
//Soft UI
import SoftAvatar from "@/components/SoftAvatar";
import SoftBox from "@/components/SoftBox";
import SoftInput from "@/components/SoftInput";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";
//Mui Components
import { Card, Grow, Tooltip } from "@mui/material";
//img
import TwilioLogo from "@/assets/images/logos/twilio.svg";
//icons
import SaveIcon from '@mui/icons-material/Save';
import { SubmitHandler, useForm } from "react-hook-form";
import { Configuration } from "@/models";
import { useEffect, useState } from "react";
import FieldInput from "@/components/Fields/FieldInput";
interface TwilioProps {
    configurations: Configuration[];
}
interface FormTwilio {
    sid_twilio: string;
    token_twilio: string;
}
const Twilio = (props : TwilioProps) => {
    const [ saving, setSaving ] = useState(false);
    const [ form, setForm ] = useState<FormTwilio>({
        sid_twilio: '',
        token_twilio: ''
    });
    const { control, handleSubmit, formState: { errors } } = useForm<FormTwilio>({
        defaultValues: form,
        values: form,
        //resolver: valibotResolver(schema),
    });
    const onSubmit: SubmitHandler<{ value: string }> = async (data: { value: string }) => {}
    useEffect(() => {
        if(props.configurations.length>0)
        {
            const currentValues = {
                sid_twilio: props.configurations.find(x=>x.name=="sid_twilio")!.value,
                token_twilio: props.configurations.find(x=>x.name=="token_twilio")!.value
            }
            setForm(currentValues);
            console.log(props.configurations)
        }
    },[props.configurations]); 
    return (
        <Grow in>
        <Card>                
            <SoftBox p={3} component="form" role="form">
                <SoftBox
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    flexDirection={{ xs: "column", sm: "row" }}
                >
                    <SoftBox display="flex" alignItems="center">
                        <SoftAvatar src={TwilioLogo.src} alt="Twilio logo" variant="rounded" />
                        <SoftBox ml={2} lineHeight={0}>
                            <SoftTypography variant="h5" fontWeight="bold">
                                Twilio
                          </SoftTypography>
                            <SoftTypography variant="button" color="text" fontWeight="regular">
                                API
                          </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                </SoftBox>
                <SoftBox
                    bgColor="grey-100"
                    borderRadius="lg"
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    flexDirection={{ xs: "column", sm: "row" }}
                    my={3}
                    py={1}
                    pl={{ xs: 1, sm: 2 }}
                    pr={1}
                >
                    <SoftTypography variant="button" fontWeight="medium" color="text">
                        Account SID
                    </SoftTypography>
                    <SoftBox width={{ xs: "100%", sm: "65%", md: "65%" }} mt={{ xs: 1, sm: 0 }}>
                        <FieldInput control={control} name="sid_twilio" size="small"/> 
                    </SoftBox>
                </SoftBox>
                <SoftBox
                    bgColor="grey-100"
                    borderRadius="lg"
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    flexDirection={{ xs: "column", sm: "row" }}
                    my={3}
                    py={1}
                    pl={{ xs: 1, sm: 2 }}
                    pr={1}
                >
                      <SoftTypography variant="button" fontWeight="medium" color="text">
                        Auth Token
                      </SoftTypography>
                      <SoftBox width={{ xs: "100%", sm: "65%", md: "65%" }} mt={{ xs: 1, sm: 0 }}>                          
                        <FieldInput control={control} name="token_twilio" size="small"/>                          
                      </SoftBox>
                </SoftBox>
                <SoftBox
                    //bgColor="grey-100"
                    borderRadius="lg"
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    flexDirection={{ xs: "column", sm: "row" }}
                    my={3}
                    py={1}
                    pl={{ xs: 1, sm: 2 }}
                    pr={1}
                >
                      <SoftTypography variant="button" fontWeight="medium" color="text">
                          Webhook
                      </SoftTypography>
                      <SoftBox width={{ xs: "100%", sm: "65%", md: "65%" }} mt={{ xs: 1, sm: 0 }}>
                          <Tooltip title="Copy" placement="top">
                              <SoftInput name="tokenTwilio" size="small" disabled value={"/api/Twilio/Whatsapp"}/>
                          </Tooltip>
                      </SoftBox>
                </SoftBox>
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
export default Twilio;