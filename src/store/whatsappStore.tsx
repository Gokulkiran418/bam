import { create } from 'zustand';
import axios from 'axios';

import { ContactWhatsapp, Whatsapp, PhoneNumber } from "@/models";
import { getCookie } from '@/actions/Cookies';
import Notification from '@/tools/Notification';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import AudioPlayer from '@/tools/AudioPlayer';
import { FormattedClient } from "@/hooks/useUserClients";
interface WhatsappStore {
    contact: ContactWhatsapp | null;
    contacts: ContactWhatsapp[] | null;
    phone: PhoneNumber | null;
    whatsapps: Whatsapp[] | null;
    error: string | null;
    imagesLoaded: number;
    // Client integration
    clients: FormattedClient[];
    selectedClient: FormattedClient | null;
    isClientMode: boolean;
    setPhone: (phone: PhoneNumber) => void;
    setContact: (contact: ContactWhatsapp | null) => void;
    setContacts: (contacts: ContactWhatsapp[] | null) => void;
    setWhatsapps: (whatsapps: Whatsapp[] | null) => void;
    addWhatsapps: (whatsapps: Whatsapp[]) => void;
    setImagesLoaded: (imagesLoaded: number) => void;
    clearImagesLoaded: () => void;
    updateContact: (updatedContact: ContactWhatsapp) => void;
    insertWhatsappWebhook: (whatsapp: Whatsapp) => void;
    // Client actions
    setClients: (clients: FormattedClient[]) => void;
    setSelectedClient: (client: FormattedClient | null) => void;
    setIsClientMode: (isClientMode: boolean) => void;
    clear: () => void;
}
const useWhatsappStore = create<WhatsappStore>((set) => ({
    contact: null,
    contacts: null,
    phone: null,
    whatsapps: null,
    error: null,
    imagesLoaded: 0,
    // Client integration state
    clients: [],
    selectedClient: null,
    isClientMode: false,
    setPhone: (phone) => set({ phone }),
    setContact: (contact: ContactWhatsapp | null) => set({ contact }),
    setContacts: (contacts: ContactWhatsapp[] | null) => set({ contacts }),
    setWhatsapps: (whatsapps: Whatsapp[] | null) => set({ whatsapps }),
    addWhatsapps: (whatsapps: Whatsapp[]) => set((state) => ({ whatsapps: whatsapps.concat(state.whatsapps == null ? [] : state.whatsapps) })),
    setImagesLoaded: (imagesLoaded) => set(state => ({ imagesLoaded: state.imagesLoaded + imagesLoaded })),
    clearImagesLoaded: () => set(state => ({ imagesLoaded: 0 })),
    updateContact: (updatedContact: ContactWhatsapp) => set((state) => ({
        contacts: state.contacts?.map((contact) => contact.phoneNumber == updatedContact.phoneNumber ? updatedContact : contact)
    })),
    // Client actions
    setClients: (clients) => set({ clients }),
    setSelectedClient: (client) => set({ selectedClient: client }),
    setIsClientMode: (isClientMode) => set({ isClientMode }),
    insertWhatsappWebhook: (message) => {
        set((state) => {
            const { contacts, contact, phone, whatsapps } = state;
            
            const audioplayer = AudioPlayer.getInstance();
            const notification = new Notification();
            const callback = ()=>{
                notification.showSuccess(
                    `Whatsapp`,
                    `Acaba de llegar mensaje nuevo de ${message.profileName}`,
                    <WhatsAppIcon fontSize='medium' />
                )
            }
            audioplayer.play('/sounds/whatsapp.mp3', callback);



            if ((whatsapps ?? []).findIndex((c) => c.messageSid === message.messageSid) != -1) return state;
            if (!phone) return state;
            if (message.to !== `+${phone.dial}${phone.phone}` && message.from !== `+${phone.dial}${phone.phone}`) return state;

            const contactIndex = (contacts ?? []).findIndex((c) => c.phoneNumber === message.from || c.phoneNumber === message.to);
            let updatedContacts = [...(contacts ?? [])];

            if (contactIndex !== -1) {
                // Contacto existe, actualizar mensaje y mover al inicio
                const existingContact = updatedContacts[contactIndex];
                // Check if this contact is a client (if not already marked)
                const isClient = existingContact.isClient || (state.clients?.find(c =>
                  `+${c.dial}${c.phone}` === message.from
                ) !== undefined);

                updatedContacts[contactIndex] = {
                    ...existingContact,
                    message: message.body || "",
                    lastMessageDate: new Date(message.creationOn),
                    notSee: (contact?.phoneNumber === message.from || contact?.phoneNumber === message.to) ? 0 : existingContact.notSee + 1,
                    ago: message.ago,
                    date: message.date,
                    hour: message.hour,
                    isClient: isClient,
                    clientId: isClient ? state.clients?.find(c => `+${c.dial}${c.phone}` === message.from)?.id : existingContact.clientId,
                };
                if ((contact?.phoneNumber === message.from || contact?.phoneNumber === message.to)) {
                    getCookie('jwt').then((token) => {
                        const url = `/api/Twilio/Whatsapp/Get?from=%2B${phone!.dial}${phone!.phone}&to=${contact!.phoneNumber.replace("+", "%2B")}&skip=${0}&limit=${7}`;
                        axios.get(url, {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        })
                    });
                }
                updatedContacts = [updatedContacts[contactIndex], ...updatedContacts.filter((_, i) => i !== contactIndex)];
            }
            else {
                // Contacto nuevo, agregarlo
                // Check if this new contact is a client
                const matchingClient = state.clients?.find(c => `+${c.dial}${c.phone}` === message.from);

                updatedContacts = [
                    {
                        phoneNumber: message.from,
                        message: message.body || "",
                        profileName: matchingClient?.fullName || message.profileName,
                        lastMessageDate: new Date(message.creationOn),
                        notSee: 1,
                        status: "",
                        ago: message.ago,
                        date: message.date,
                        hour: message.hour,
                        isClient: !!matchingClient,
                        clientId: matchingClient?.id,
                    },
                    ...updatedContacts,
                ];

            }


            const updatedWhatsapps = (contact?.phoneNumber === message.from || contact?.phoneNumber === message.to) ? [...(whatsapps || []), message] : whatsapps;

            return ({ whatsapps: updatedWhatsapps, contacts: updatedContacts });
        });
    },
    clear: () => set({ 
        contact: null, 
        contacts: null, 
        phone: null, 
        whatsapps: null,
        selectedClient: null,
        isClientMode: false,
        clients: [],
    }),
}));

export default useWhatsappStore;