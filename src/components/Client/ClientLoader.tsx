import { useEffect, useRef } from 'react';
import { useUserClients } from '@/hooks/useUserClients';
import useSmsStore from '@/store/smsStore';
import useWhatsappStore from '@/store/whatsappStore';

/**
 * Component that automatically loads client data and integrates it with messaging stores
 * This component should be mounted in the main SMS and WhatsApp pages
 */
const ClientLoader = () => {
  const { clients } = useUserClients();
  const { contacts, setContacts, setClients: setSmsClients } = useSmsStore();
  const { contacts: whatsappContacts, setContacts: setWhatsappContacts, setClients: setWhatsappClients } = useWhatsappStore();
  
  // Use refs to track if we've already processed contacts to prevent infinite loops
  const smsProcessedRef = useRef(false);
  const whatsappProcessedRef = useRef(false);

  // First, populate the stores with client data
  useEffect(() => {
    if (clients.length > 0) {
      setSmsClients(clients);
      setWhatsappClients(clients);
    }
  }, [clients, setSmsClients, setWhatsappClients]);

  useEffect(() => {
    // Only process when we have clients
    if (clients.length > 0) {
      // Process SMS contacts only once
      if (contacts && contacts.length > 0 && !smsProcessedRef.current) {
        const updatedContacts = contacts.map(contact => {
          const matchingClient = clients.find(client =>
            `+${client.dial}${client.phone}` === contact.phone
          );
          return {
            ...contact,
            isClient: !!matchingClient,
            clientId: matchingClient?.id || undefined,
            name: matchingClient?.fullName || contact.name
          };
        });
        setContacts(updatedContacts);
        smsProcessedRef.current = true;
      }

      // Process WhatsApp contacts only once
      if (whatsappContacts && whatsappContacts.length > 0 && !whatsappProcessedRef.current) {
        const updatedWhatsappContacts = whatsappContacts.map(contact => {
          const matchingClient = clients.find(client =>
            `+${client.dial}${client.phone}` === contact.phoneNumber
          );
          return {
            ...contact,
            isClient: !!matchingClient,
            clientId: matchingClient?.id || undefined,
            profileName: matchingClient?.fullName || contact.profileName
          };
        });
        setWhatsappContacts(updatedWhatsappContacts);
        whatsappProcessedRef.current = true;
      }
    }
  }, [clients, contacts, whatsappContacts, setContacts, setWhatsappContacts]);

  // Reset processed flags when clients change
  useEffect(() => {
    smsProcessedRef.current = false;
    whatsappProcessedRef.current = false;
  }, [clients]);

  // Component doesn't render anything, just handles data loading
  return null;
};

export default ClientLoader;
