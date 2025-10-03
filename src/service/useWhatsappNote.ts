import { WhatsappNote } from "@/models/WhatsappNote";
import useAxios from "@/hooks/useAxios";

const useWhatsappNoteService = () => {
    const  insert = useAxios<WhatsappNote>({
        url: `/api/WhatsappNote/Insert`,
        method: `POST`
    });
    const  getByPhone = useAxios<WhatsappNote[]>({
        url: `/api/WhatsappNote/Get/`,
        method: `POST`
    });
    return { 
        insert,
        getByPhone
    }
}
export default useWhatsappNoteService;