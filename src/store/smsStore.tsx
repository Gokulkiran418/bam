import { Contact, Message, PhoneNumber } from "@/models";
import Notification from '@/tools/Notification';
import AudioPlayer from '@/tools/AudioPlayer';
import { FormattedClient } from "@/hooks/useUserClients";

import { create } from "zustand";
import SmsIcon from '@mui/icons-material/Sms';
interface SmsStore {
  contact: Contact | null;
  contacts: Contact[] | null;
  phone: PhoneNumber | null;
  messages: Message[] | null;
  error: string | null;
  imagesLoaded: number;
  // Client integration
  clients: FormattedClient[];
  selectedClient: FormattedClient | null;
  isClientMode: boolean;
  setPhone: (phone: PhoneNumber) => void;
  setContact: (contact: Contact | null) => void;
  setContacts: (contacts: Contact[] | null) => void;
  setMessages: (messages: Message[] | null) => void;
  addMessages: (messages: Message[]) => void;
  setImagesLoaded: (imagesLoaded: number) => void;
  clearImagesLoaded: () => void;
  insertMessageWebhook: (message: Message) => void;
  // Client actions
  setClients: (clients: FormattedClient[]) => void;
  setSelectedClient: (client: FormattedClient | null) => void;
  setIsClientMode: (isClientMode: boolean) => void;
  clear: () => void;
}
const useSmsStore = create<SmsStore>((set) => ({
  contact: null,
  contacts: null,
  phone: null,
  messages: null,
  error: null,
  imagesLoaded: 0,
  // Client integration state
  clients: [],
  selectedClient: null,
  isClientMode: false,
  setPhone: (phone) => set({ phone }),
  setContact: (contact: Contact | null) => set({ contact }),
  setContacts: (contacts: Contact[] | null) => set({ contacts }),
  setMessages: (messages: Message[] | null) => set({ messages }),
  addMessages: (messages: Message[]) => set((state) => ({  messages: messages.concat(state.messages == null ? [] : state.messages) })),
  setImagesLoaded: (imagesLoaded) =>
    set((state) => ({ imagesLoaded: state.imagesLoaded + imagesLoaded })),
  clearImagesLoaded: () => set((state) => ({ imagesLoaded: 0 })),
  // Client actions
  setClients: (clients) => set({ clients }),
  setSelectedClient: (client) => set({ selectedClient: client }),
  setIsClientMode: (isClientMode) => set({ isClientMode }),
  insertMessageWebhook: (message) => {
    set((state) => {
      const { contacts, contact, phone, messages } = state;

      const audioplayer = AudioPlayer.getInstance();
      const notification = new Notification();
      const callback = ()=>{
          notification.showInfo(
              `SMS`,
              `Acaba de llegar mensaje nuevo de ${message.from}`,
              <SmsIcon/>
          )
      }
      audioplayer.play('/sounds/notification.mp3', callback);


      if (message.smsUid == null) {
        if ((messages ?? []).findIndex((c) => c.sid === message.sid) != -1)  return state;        
      }
      if (message.sid == null) {
        if ( (messages ?? []).findIndex((c) => c.smsUid === message.smsUid) != -1 ) return state;
      }
      if (!phone) return state;
      if ( !message.to.includes(`+${phone.dial}${phone.phone}`) &&  message.from !== `+${phone.dial}${phone.phone}`) return state;

      const contactIndex = (contacts ?? []).findIndex((c) => c.phone === message.from || message.to.includes(c.phone) );
      let updatedContacts = [...(contacts ?? [])];

      if (contactIndex !== -1) {
        const existingContact = updatedContacts[contactIndex];
        // Check if this contact is a client (if not already marked)
        const isClient = existingContact.isClient || (state.clients?.find(c =>
          `+${c.dial}${c.phone}` === message.from
        ) !== undefined);

        updatedContacts[contactIndex] = {
          ...existingContact,
          message: message.body || "",
          lastMessageDate: new Date(message.creationOn),
          see: (contact?.phone === message.from || message.to.includes(contact!.phone)) ? 0 : (existingContact.see ?? 0) + 1,
          ago: message.ago,
          date: message.date,
          hour: message.hour,
          isClient: isClient,
          clientId: isClient ? state.clients?.find(c => `+${c.dial}${c.phone}` === message.from)?.id : existingContact.clientId,
        }

        updatedContacts = [updatedContacts[contactIndex], ...updatedContacts.filter((_, i) => i !== contactIndex)];
      }
      else {
        let country = "";
        let dial = "";
        if (message.from.includes("+1")) {
          country = "/img/flags/USA.png";
          dial = "1";
        }
        if (message.from.includes("+52")) {
          country = "/img/flags/MEX.png";
          dial = "52";
        }
        if (message.from.includes("+51")) {
          country = "/img/flags/PER.png";
          dial = "51";
        } else {
          country = "/img/flags/placeholder.png";
        }
        // Check if this new contact is a client
        const matchingClient = state.clients?.find(c => `+${c.dial}${c.phone}` === message.from);

        updatedContacts = [
          {
            ago: message.ago,
            date: message.date,
            hour: message.hour,
            message: message.body || "",
            phone: message.from,
            see: 1,
            id: message.from,
            lastMessage: message.creationOn.toString(),
            country: country,
            dial: dial == "" ? dial : "1",
            lastMessageDate: new Date(message.creationOn),
            isClient: !!matchingClient,
            clientId: matchingClient?.id,
            name: matchingClient?.fullName,
          },
          ...updatedContacts,
        ];
      }

      const updateMessages = (contact?.phone === message.from || message.to.includes(contact?.phone??"")) ? [...(messages || []), message] : messages;

      return ({ messages: updateMessages, contacts: updatedContacts });
    });
  },
  clear: () =>
    set({
      contact: null,
      contacts: null,
      phone: null,
      messages: null,
      selectedClient: null,
      isClientMode: false,
    }),
}));

export default useSmsStore;
