'use client';
import { ChangeEvent, useMemo, useState } from "react";
//SoftUI components
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftInput from "@/components/SoftInput";
import SoftTypography from "@/components/SoftTypography";
//Material-UI components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid2";
import Grow from "@mui/material/Grow";
//My components
import Chat from "@/components/pages/mensajes/SMS/Chat";
import ItemContact from "@/components/pages/mensajes/SMS/ItemContact";
import ModalNewMessage from "@/components/pages/mensajes/SMS/ModalNewMessage";
import SelectPhoneNumbers from "@/components/pages/mensajes/SMS/SelectPhoneNumbers";
import SkeletonItemContact from "@/components/pages/mensajes/SMS/SkeletonItemContact";
import ClientLoader from "@/components/Client/ClientLoader";
//Models
import { Contact, PhoneNumber } from "@/models";
//Libraries
import { db } from "@/indexDb/db";
import { useLiveQuery } from "dexie-react-hooks";
//Hooks
import Fetch from "@/tools/fetch";
//Store
import useSmsStore from "@/store/smsStore";
import useSoftUIStore from "@/store/softUIStore";
const SMS = () => {
    const [ search, setSearch] = useState("");    
    const [ openModal, setOpenModal ] = useState<boolean>(false);
    const [ loadingContacts, setLoadingContacts ] = useState<boolean>(false);
    const { contact, contacts, setContacts, setPhone, setContact, setMessages } = useSmsStore();
    const { sidenavColor } = useSoftUIStore();
    const phoneNumbers = useLiveQuery(() => db.phoneNumbers.toArray())?.sort((a,b)=>{
        if(a.name>b.name){
            return 1;
        }
        if(a.name<b.name)
        {
            return -1;
        }
        return 0;
    });
    const handlePhoneNumber = (phone: PhoneNumber) => {
        setLoadingContacts(true);
        setPhone(phone);
        setContact(null);
        setMessages(null);
        Fetch({url:`/api/Telnyx/Contacts/+${phone.dial}${phone.phone}`}).then(async (response)=>{
            if(response.ok){
                const data = await response.json();
                setContacts(data);
            }
        }).finally(()=>{
            setLoadingContacts(false);
        });
    };
    const sort = (a: Contact, b: Contact) => {
        // Clients appear first, then by last message date
        if (a.isClient && !b.isClient) return -1;
        if (!a.isClient && b.isClient) return 1;
        return new Date(b.lastMessageDate.toString()).getTime()- new Date(a.lastMessageDate.toString()).getTime();
    }
    const filterContacts = useMemo( ( ) => {
        if ( search !== "" && contacts !== null) {
            return contacts.filter(item => item.phone.toLowerCase().indexOf(search.toLocaleLowerCase()) > -1 || ((item.name !== undefined && item.name !== null) && item.name.toLowerCase().indexOf(search.toLocaleLowerCase()) > -1));
        }
        return contacts;
    }, [ search, contacts ] );
    return (
        <SoftBox>
            <ClientLoader />
            <ModalNewMessage openModal={openModal} handleClose={()=>setOpenModal(false)} setContacts={setContacts}/>
            <Grid container spacing={2}>
                <Grid size={{md:12}} mb={1}>
                    <Grow in>
                        <Card>
                            <SoftBox p={3}>
                                <Grid size={{md:4}} >
                                    <SelectPhoneNumbers phoneNumbers={phoneNumbers??[]} handlePhoneNumber={handlePhoneNumber}/>
                                </Grid>
                            </SoftBox>
                        </Card>
                    </Grow>
                </Grid>
                <Grid size={{md:4}} p={1}>
                    <Grow in={contacts!=null}>
                        <Card>
                            <SoftBox p={3}>
                                <SoftTypography variant="h5">Contactos</SoftTypography>
                            </SoftBox>
                            <SoftBox px={3} py={0}>
                                <SoftButton color={sidenavColor} onClick={()=> setOpenModal(true)} fullWidth>Nuevo Mensaje</SoftButton>
                            </SoftBox>
                            <SoftBox px={3} py={2}>
                                <SoftInput placeholder="Buscar Contacto" onChange={(e:ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}/>
                            </SoftBox>
                            <SoftBox height={400} sx={{overflow: "hidden",  overflowY: "scroll",}} >
                                {
                                    !loadingContacts && (filterContacts??[]).sort(sort).map((item: Contact, index: number) => (
                                        <Grow in={true} key={`contact-${index}`}>
                                            <div>
                                                <ItemContact 
                                                    key={`contact-${index}`} 
                                                    contact={item}
                                                />
                                            </div>
                                        </Grow>
                                    ))
                                }
                                {loadingContacts &&  [...new Array(5)].map((item, index)=>(<SkeletonItemContact key={index}/>))}
                            </SoftBox>
                        </Card>
                    </Grow>
                </Grid>
                <Grid size={{md:8}} p={1}>
                    {
                        contact!==null && (
                            <Chat/>
                        )
                    }
                </Grid>
            </Grid>
        </SoftBox>
    )
}
export default SMS;
