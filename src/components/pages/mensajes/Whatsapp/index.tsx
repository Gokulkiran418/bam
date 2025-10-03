'use client';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
//SoftUI components
import SoftBox from "@/components/SoftBox";
import SoftInput from "@/components/SoftInput";
import SoftTypography from "@/components/SoftTypography";
import SoftSocialButton from "@/components/SoftSocialButton";
//Material-UI components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid2";
import Grow from "@mui/material/Grow";
//My components
import Chat from "@/components/pages/mensajes/Whatsapp/Chat";
import ItemContact from "@/components/pages/mensajes/Whatsapp/ItemContact";
import ModalNewMessage from "@/components/pages/mensajes/Whatsapp/ModalNewMessage";
import SelectPhoneNumbers from "@/components/pages/mensajes/Whatsapp/SelectPhoneNumbers";
import SkeletonItemContact from "@/components/pages/mensajes/Whatsapp/SkeletonItemContact";
import ClientLoader from "@/components/Client/ClientLoader";
//Models
import { ContactWhatsapp, PhoneNumber } from "@/models";
//Libraries
import { db } from "@/indexDb/db";
import { useLiveQuery } from "dexie-react-hooks";
//Hooks
import Fetch from "@/tools/fetch";
import useWhatsappStore from "@/store/whatsappStore";
import useSoftUIStore from "@/store/softUIStore";
import useWhatsappService from "@/service/useWhatsappService";
import useUserClients from "@/hooks/useUserClients";

const Whatsapp = () => {
    const [search, setSearch] = useState("");
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [loadingContacts, setLoadingContacts] = useState<boolean>(false);

    const { contact, contacts, phone, setPhone, setContact, setContacts, setWhatsapps, setClients } = useWhatsappStore();
    const { darkMode } = useSoftUIStore();

    const phoneNumbers = useLiveQuery(() => db.phoneNumbers.toArray());

    const useWhatsapp = useWhatsappService();

    // Fetch and integrate client data for messaging
    const { clients: userClients, loading: loadingClients } = useUserClients();

    // Populate WhatsApp store with client data for messaging integration
    useEffect(() => {
        if (userClients && userClients.length > 0) {
            setClients(userClients);
        }
    }, [userClients, setClients]);

    const handlePhoneNumber = async (selectedPhone: PhoneNumber) => {
        setLoadingContacts(true);
        setPhone(selectedPhone);
        setContact(null);
        setWhatsapps(null);
        
        try {
            // Use Fetch instead of the problematic hook
            const response = await Fetch({
                url: `/api/Twilio/Whatsapp/Contacts/+${selectedPhone?.dial}${selectedPhone?.phone}`,
                method: 'GET'
            });
            
            if (response.ok) {
                const contactsData = await response.json();
                setContacts(contactsData);
            }
        } finally {
            setLoadingContacts(false);
        }
    };

    // Create a dummy execute function for the modal when no phone is selected
    const modalExecute = async (data: any) => {
        if (!phone) return;
        const response = await Fetch({
            url: data.url,
            method: data.method,
            body: data.data ? JSON.stringify(data.data) : undefined
        });
        
        if (response.ok) {
            return await response.json();
        }
        return null;
    };

    const sort = (a: ContactWhatsapp, b: ContactWhatsapp) => {
        // Clients appear first, then by last message date
        if (a.isClient && !b.isClient) return -1;
        if (!a.isClient && b.isClient) return 1;
        return new Date(b.lastMessageDate.toString()).getTime() - new Date(a.lastMessageDate.toString()).getTime();
    }

    const filterContacts = useMemo(() => {
        if (search !== "" && contacts !== null) {
            return contacts.filter(item => item.phoneNumber.toLowerCase().indexOf(search.toLocaleLowerCase()) > -1 || ((item.profileName !== undefined && item.profileName !== null) && item.profileName.toLowerCase().indexOf(search.toLocaleLowerCase()) > -1));
        }
        return contacts;
    }, [search, contacts]);

    return (
        <SoftBox>
            <ClientLoader />
            <ModalNewMessage openModal={openModal} handleClose={() => setOpenModal(false)} execute={modalExecute} />
            <Grid container spacing={2}>
                <Grid size={12} mb={1}>
                    <Grow in>
                        <Card>
                            <SoftBox p={3}>
                                <Grid size={4}>
                                    <SelectPhoneNumbers phoneNumbers={phoneNumbers?.filter(x => x.whatsapp == true) ?? []} handlePhoneNumber={handlePhoneNumber} />
                                </Grid>
                            </SoftBox>
                        </Card>
                    </Grow>
                </Grid>
                <Grid size={4} p={1}>
                    <Grow in={contacts != null}>
                        <Card>
                            <SoftBox p={3} bgColor={darkMode ? undefined : "grey-200"}>
                                <SoftTypography variant="h5">Contactos</SoftTypography>
                            </SoftBox>
                            <SoftBox px={3} py={0} bgColor={darkMode ? undefined : "grey-200"}>
                                <SoftSocialButton color="whatsapp" onClick={() => setOpenModal(true)} fullWidth>Nuevo Mensaje</SoftSocialButton>
                            </SoftBox>
                            <SoftBox px={3} py={2} bgColor={darkMode ? undefined : "grey-200"}>
                                <SoftInput placeholder="Buscar Contacto" onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} />
                            </SoftBox>
                            <SoftBox height={400} sx={{ overflow: "hidden", overflowY: "scroll", }} >
                                {
                                    !loadingContacts && (filterContacts ?? []).sort(sort).map((item: ContactWhatsapp, index: number) => (
                                        <Grow in={true} key={`contact-${index}`}>
                                            <div>
                                                <ItemContact
                                                    key={`contactWhatsapp-${index}`}
                                                    contact={item}
                                                />
                                            </div>
                                        </Grow>
                                    ))
                                }
                                {
                                    loadingContacts && [...new Array(5)].map((_, index) => (<SkeletonItemContact key={index} />))
                                }
                            </SoftBox>
                        </Card>
                    </Grow>
                </Grid>
                <Grid size={8} p={1}>
                    {
                        contact !== null && (
                            <Chat />
                        )
                    }
                </Grid>
            </Grid>
        </SoftBox>
    )
}
export default Whatsapp;