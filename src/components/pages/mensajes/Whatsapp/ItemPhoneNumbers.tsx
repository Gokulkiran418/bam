//Soft UI Components
import SoftTypography from "@/components/SoftTypography";
import SoftBadge from "@/components/SoftBadge";
import SoftBox from "@/components/SoftBox";
//Hooks
import useText  from '@/tools/useText';
//Store
import softUIStore from '@/store/softUIStore';
//Models
import { PhoneNumber } from "@/models";

const ItemPhoneNumbers=( { phoneNumber}:{phoneNumber: PhoneNumber})=>{
    const { sidenavColor:color, darkMode } = softUIStore();
    const { phoneFormat }=useText(`+${phoneNumber.dial}${phoneNumber.phone}`)
    const { format } =phoneFormat();
    return (
        <SoftBox display="flex" flexDirection="row" alignItems="center" justifyContent="space-between" >
            <SoftBox display="flex" flexDirection="column">
                <SoftTypography color={"whatsapp"} variant="h6">{phoneNumber.name}</SoftTypography>
                <SoftTypography color={darkMode? "light":"secondary"} variant="caption">{format}</SoftTypography>
            </SoftBox>
            {
                phoneNumber.messagesSee!==0 && (
                    <SoftBadge badgeContent={phoneNumber.messagesSee?.toString() }  color={color}  max={999} container variant="contained"/>
                )
            }
        </SoftBox>
    )
}
export default ItemPhoneNumbers;