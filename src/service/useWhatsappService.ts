import { WhatsappTemplate } from "@/models/WhatsappTemplate";
import { ContactWhatsapp } from "@/models/ContactWhatsapp";
import useAxios from "@/hooks/useAxios";
import { Whatsapp } from "@/models";

const useWhatsappService = () => {
    const getContacts = (phone: string) => useAxios<ContactWhatsapp[]>({
        method: 'GET',
        url: `/api/Twilio/Whatsapp/Contacts/${phone}`,
    });
    const sendTemplate = useAxios<Whatsapp>({
        method: 'POST',
        url:`/api/Twilio/Whatsapp/Template/Send`
    });

    const sendMessage = useAxios<Whatsapp>( {
        method: 'POST',
        url:`/api/Twilio/Whatsapp/Send`
    });

    const getTemplates = useAxios<WhatsappTemplate>({
        method: 'GET',
        url:`/api/Twilio/Whatsapp/Templates`
    });

    return {
        getContacts,
        getTemplates,
        sendTemplate,
        sendMessage,
    }
}
export default useWhatsappService;