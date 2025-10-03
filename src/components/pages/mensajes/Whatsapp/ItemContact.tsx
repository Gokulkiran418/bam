'use client';
//Soft UI components
import SoftAvatar from "@/components/SoftAvatar";
import SoftBadge from "@/components/SoftBadge";
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
//Store
import useWhatsappStore from "@/store/whatsappStore";
//Models
import { ContactWhatsapp, Whatsapp } from "@/models";
//Hook
import useText from "@/tools/useText";
import Fetch from "@/tools/fetch";
//images
import user from "@/assets/images/user.png";
interface ContactProps {
    contact: ContactWhatsapp;
}
const ItemContact = ({ contact }: ContactProps) => {
    const { contact: currentContact, phone, setContact, setWhatsapps, updateContact } = useWhatsappStore();
    const { phoneFormat } = useText(contact.phoneNumber);
    const { format, country } = phoneFormat();
    const handleClick = () => {
        contact.notSee = 0;
        updateContact(contact);
        setContact(contact);
        const url = `/api/Twilio/Whatsapp/Get?from=%2B${phone!.dial}${phone!.phone}&to=${contact!.phoneNumber.replace("+", "%2B")}&skip=${0}&limit=${7}`;
        Fetch({ url: url }).then(async (data) => {
            if (data.ok) {
                const result: Whatsapp[] = await data.json();
                setWhatsapps(result);
            }
            else {
                console.log('error');
            }
        }).finally(() => { });
    }
    const active = currentContact?.phoneNumber === contact.phoneNumber;
    return (
        <SoftBox
            borderRadius="md"
            variant="contained"
            mx={3}
            my={1}
            p={1}
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ "&:hover": { cursor: "pointer" }, backgroundColor: active ? 'socialMediaColors.whatsapp.main' : 'transparent.main' }}
            onClick={handleClick}
        >
            <SoftBox display="flex" flexDirection="row" alignItems="center">
                <SoftAvatar src={`${user.src}`} bgColor="light" alt="Avatar" variant="round" sx={{ img: { width: '50%' } }} />
                <SoftBox color="white" display="flex" flexDirection="column" ml={1}>
                    <SoftBox display="flex" flexDirection="row" alignItems="center" gap={1}>
                        <SoftTypography variant="h6" m={0} p={0} color={active ? "white" : "dark"}>
                            {(contact.profileName == "" || contact.profileName == null) ? format : contact.profileName}
                        </SoftTypography>
                        {contact.isClient && (
                            <SoftBadge
                                badgeContent="Cliente"
                                variant="contained"
                                color={active ? "light" : "success"}
                                size="xs"
                                style={{ fontSize: "10px" }}
                            />
                        )}
                        {
                            contact.status && (<SoftBadge
                                badgeContent={contact.status}
                                size="xs"
                                variant="contained"
                                color={'primary'}
                                style={{ fontSize: "15px", marginLeft: "4px" }}
                                circular={false}
                                max={999}
                            />)
                        }
                    </SoftBox>
                    <SoftTypography variant="caption" m={0} p={0} color={active ? "white" : "secondary"}>{contact.ago}</SoftTypography>
                    <SoftTypography variant="caption" m={0} p={0} color={active ? "white" : "text"} sx={{ textOverflow: 'ellipsis' }}>{(contact.message ?? "").slice(0, 50)}{(contact.message ?? "").length > 50 ? '...' : ''}</SoftTypography>
                </SoftBox>
            </SoftBox>
            {
                contact.notSee !== undefined && contact.notSee > 0 && (
                    <SoftBadge
                        badgeContent={contact.notSee?.toString()}
                        size="lg"
                        variant="contained"
                        color={'success'}
                        style={{ fontSize: "15px" }}
                        circular={true}
                        max={999}
                    />
                )
            }
        </SoftBox>
    );
}
export default ItemContact;