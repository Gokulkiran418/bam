import { useEffect } from "react";
//Soft components
import FieldInput from "@/components/Fields/FieldInput";
import SoftAlert from "@/components/SoftAlert";
import SoftBox from "@/components/SoftBox";
import SoftSocialButton from "@/components/SoftSocialButton";
import SoftSelect from "@/components/SoftSelect";
//Models
import { WhatsappTemplate } from "@/models/WhatsappTemplate";
//Stores
import useWhatsappStore from "@/store/whatsappStore";
import useSoftUIStore from "@/store/softUIStore";
//Mui components
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
//Library
import { Controller, SubmitHandler, useForm } from "react-hook-form";
//Icons
import SendIcon from '@mui/icons-material/Send';

import useWhatsappService from "@/service/useWhatsappService";
//My Components
import ItemTemplate from "@/components/pages/mensajes/Whatsapp/ItemTemplate";

interface ChatProps {
    message: string;
}

const ChatFooter = () => {

    const { contact, phone, whatsapps, insertWhatsappWebhook } = useWhatsappStore();
    const { darkMode } = useSoftUIStore();

    const { control, handleSubmit, reset, formState: { errors } } = useForm<ChatProps>({
        defaultValues: {
            message: ""
        },
    });

    const { sendTemplate, getTemplates, sendMessage } = useWhatsappService();
    const { loading: loadingSendTemplate, execute } = sendTemplate;
    const { data: templates, loading: loadingGetTemplate, execute: executeGetTemplates } = getTemplates;
    const { loading: loadingSendMessage, execute: executeSendMessage, error } = sendMessage;

    const onSubmit: SubmitHandler<ChatProps> = async (data) => {
        if (contact === null) return;
        if (phone === null) return;
        if (data.message === "") return;
        let model = {
            from: `+${phone?.dial}${phone?.phone}`,
            to: contact?.phoneNumber,
            body: data.message
        }
        const whatsapp = await executeSendMessage({
            method: 'POST',
            url: `/api/Twilio/Whatsapp/Send`,
            data: model
        });
        reset();
        if (whatsapp) {
            insertWhatsappWebhook(whatsapp);
        }
    }
    const onSubmitTemplete: SubmitHandler<ChatProps> = async (data) => {
        if (contact === null) return;
        if (phone === null) return;
        if (data.message === "") return;
        let model = {
            from: `+${phone?.dial}${phone?.phone}`,
            to: contact?.phoneNumber,
            contentSid: data.message
        }
        const whatsapp = await execute({
            method: 'POST',
            url: `/api/Twilio/Whatsapp/Template/Send`,
            data: model
        });
        reset();
        if (whatsapp) {
            insertWhatsappWebhook(whatsapp);
        }

    }

    const esMenorA24Horas = (fecha: string) => {
        const ahora = new Date(); // Fecha actual
        const fechaComparacion = new Date(fecha); // Convertir la cadena de fecha a un objeto Date
        const diferenciaEnMilisegundos = ahora.getTime() - fechaComparacion.getTime(); // Diferencia en Milisegundos
        const diferenciaEnHoras = diferenciaEnMilisegundos / (1000 * 60 * 60); // Convertir Milisegundos a horas      
        return diferenciaEnHoras < 24;
    }
    useEffect(() => {
        executeGetTemplates();
    }, []);
    return (
        <>
            <SoftBox px={3} pt={3} pb={1} bgColor={darkMode ? undefined : "grey-200"}>
                <SoftBox
                    display="flex"
                    flexDirection="row"
                    component="form"
                    role="form"
                    onSubmit={whatsapps !== null && esMenorA24Horas(whatsapps.at(-1)?.creationOn.toString() ?? "") ? handleSubmit(onSubmit) : handleSubmit(onSubmitTemplete)}
                >
                    {
                        whatsapps != null && esMenorA24Horas(whatsapps.at(-1)?.creationOn.toString() ?? "") ? (
                            <FieldInput control={control} name="message" placeholder="Escribe un mensaje" />
                        )
                            :
                            (
                                <Grid container width={1}>
                                    <Grid size={11}>
                                        <Controller
                                            name="message"
                                            control={control}
                                            render={
                                                ({ field: { value, onChange } }) => (
                                                    <SoftSelect
                                                        isSearchable={false}
                                                        placeholder="Seleccionar plantilla"
                                                        options={templates}
                                                        size="medium"
                                                        style={{ width: '100%' }}
                                                        onChange={(e: WhatsappTemplate) => onChange(e.contentSid)}
                                                        getOptionLabel={(option: WhatsappTemplate) => (<ItemTemplate template={option} />)}
                                                        getOptionValue={(option: WhatsappTemplate) => { return option; }}
                                                    />
                                                )
                                            }
                                        />
                                    </Grid>
                                    <Grid
                                        size={1}
                                        display={"flex"}
                                        alignItems={"center"}
                                        justifyContent="center"
                                    >
                                        {
                                            loadingGetTemplate && (
                                                <Fade in={loadingGetTemplate}>
                                                    <CircularProgress color="success" size={"20px"} />
                                                </Fade>
                                            )
                                        }
                                    </Grid>
                                </Grid>
                            )
                    }
                    &nbsp;&nbsp;
                    <SoftSocialButton color="whatsapp" iconOnly={true} type="submit">
                        {
                            loadingSendTemplate || loadingSendMessage ? (
                                <Fade in={loadingSendTemplate || loadingSendMessage}>
                                    <CircularProgress color="inherit" size={"20px"} />
                                </Fade>
                            ) : (
                                <Fade in={!loadingSendTemplate || !loadingSendMessage}>
                                    <SendIcon />
                                </Fade>
                            )
                        }
                    </SoftSocialButton>
                </SoftBox>
            </SoftBox>
            <SoftBox px={3} py={1} bgColor={darkMode ? undefined : "grey-200"}>
                {
                    error !== null && (
                        <SoftAlert color="error">
                            {error.message}
                        </SoftAlert>
                    )
                }
            </SoftBox>
        </>
    );
}
export default ChatFooter;