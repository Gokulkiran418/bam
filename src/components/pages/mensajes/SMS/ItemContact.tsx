//Soft UI components
import SoftAvatar from "@/components/SoftAvatar";
import SoftBadge from "@/components/SoftBadge";
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
//Store
import useSoftUIStore from "@/store/softUIStore";
import useSmsStore from "@/store/smsStore";
//Models
import { Contact, Message } from "@/models";
//Hook
import useText from "@/tools/useText";
import Fetch from "@/tools/fetch";
interface ContactProps {
    contact: Contact;
}
const ItemContact = ({ contact }: ContactProps) => {
    const { sidenavColor } = useSoftUIStore();
    const { contact:currentContact, phone, setContact, setMessages } = useSmsStore();
    const { phoneFormat } = useText(contact.phone);
    const { format, country } = phoneFormat();
    const handleClick = () => {
        setContact(contact);
        const url =`/api/Telnyx/Get?from=%2B${phone!.dial}${phone!.phone}&to=${contact!.phone.replace("+","%2B")}&skip=${0}&limit=${7}`;        
        Fetch({url: url}).then(async (data) => {
            if(data.ok){
                const result: Message[] = await data.json();
                setMessages(result);
            }
            else
            {
                console.log('error');
            }
        }).finally(()=>{});
    }
    const active = currentContact?.id === contact.id;
    return (
        <SoftBox 
            borderRadius="md"
            bgColor={active?sidenavColor:"transparent"}
            variant="contained"
            mx={3}
            my={1}
            p={1}
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ "&:hover": { cursor: "pointer",  } }}
            onClick={handleClick}
        >
            <SoftBox display="flex" flexDirection="row" alignItems="center">
                <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/img/flags/${country}.png`} alt="Avatar" variant="rounded"/>
                <SoftBox color="white" display="flex" flexDirection="column" ml={1}>
                    <SoftBox display="flex" flexDirection="row" alignItems="center" gap={1}>
                        <SoftTypography variant="h6" m={0} p={0} color={ active ? "white":"dark"}>
                            {contact.isClient ? contact.name || format : contact.name || format}
                        </SoftTypography>
                        {contact.isClient && (
                            <SoftBadge
                                badgeContent="Cliente"
                                variant="contained"
                                color={active ? "light" : "info"}
                                size="xs"
                                style={{ fontSize: "10px" }}
                            />
                        )}
                    </SoftBox>
                    {contact.name && <SoftTypography variant="caption"  m={0} p={0} color={ active ? "white":"secondary"}>{format}</SoftTypography>}
                    <SoftTypography variant="caption"  m={0} p={0} color={ active ? "white":"secondary"}>{contact.ago}</SoftTypography>
                    <SoftTypography variant="caption"  m={0} p={0} color={ active ? "white":"text"} sx={{ textOverflow: 'ellipsis' }}>{contact.message}</SoftTypography>
                </SoftBox>
            </SoftBox>
            {
                contact.see !== undefined && contact.see > 0 && (
                    <SoftBadge
                        badgeContent={contact.see?.toString()}
                        size="lg"
                        variant="contained"
                        color={ sidenavColor }
                        style={{fontSize:"15px"}}
                        circular={true} 
                        max={999}
                    />
                )
            }
            
        </SoftBox>
    );
}
export default ItemContact;