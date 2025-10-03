//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftSelect from "@/components/SoftSelect";
import SoftTypography from "@/components/SoftTypography";
//My components
import ItemPhoneNumbers from "@/components/pages/mensajes/Whatsapp/ItemPhoneNumbers";
//Models
import { PhoneNumber } from "@/models";
interface SelectPhoneNumbersProps {
    phoneNumbers: PhoneNumber[];
    handlePhoneNumber: (phone: PhoneNumber) => void;
}
const SelectPhoneNumbers=( { phoneNumbers, handlePhoneNumber }: SelectPhoneNumbersProps )=>{
    return (
        <>
            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography
                    component="label"
                    variant="caption"
                    fontWeight="bold"
                    textTransform="capitalize"
                >
                    Teléfono
                </SoftTypography>
            </SoftBox>
            <SoftSelect
                isSearchable={false}
                placeholder="Seleccionar teléfono"
                options={phoneNumbers}
                onChange={handlePhoneNumber}
                getOptionLabel={(option: PhoneNumber) => ( <ItemPhoneNumbers phoneNumber={option}/>)}
                getOptionValue={(option: PhoneNumber) => { return option;}}
            />
        </>
        
    )
}
export default SelectPhoneNumbers;