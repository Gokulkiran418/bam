//Soft UI Components
import SoftTypography from "@/components/SoftTypography";
import SoftBox from "@/components/SoftBox";
//Models
import { WhatsappTemplate } from "@/models";
const ItemTemplate=( { template}:{template: WhatsappTemplate})=>{
    return (
        <SoftBox display="flex" flexDirection="row" alignItems="center" justifyContent="space-between" >
            <SoftBox display="flex" flexDirection="column">
                <SoftTypography color={"whatsapp"} variant="h6">{template.name}</SoftTypography>
                <SoftTypography color={"secondary"} variant="caption">{template.body}</SoftTypography>
            </SoftBox>
        </SoftBox>
    )
}
export default ItemTemplate;