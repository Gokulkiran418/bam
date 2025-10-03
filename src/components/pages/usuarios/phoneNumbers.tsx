import FieldCheckbox from '@/components/Fields/FieldCheckbox';
import FieldSwitch from '@/components/Fields/FieldSwitch';
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import { PhoneNumber, User } from '@/models';
import useText from "@/tools/useText";
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import { Fragment } from 'react';
import { Control, useFieldArray } from 'react-hook-form';
interface PhoneNumbersProps {
    phoneNumber: PhoneNumber;
    index: number;
    control: Control<User, any>;
    checked?: boolean;
    checkedSMS?: boolean;
    checkedEmail?: boolean;

}
const PhoneNumbers = ({ phoneNumber, index, control, checked, checkedSMS, checkedEmail } : PhoneNumbersProps) => {
    const { phoneFormat } = useText(`+${phoneNumber.dial}${phoneNumber.phone}`)
    const { format } = phoneFormat();
    
    return(
        <Grid container key={phoneNumber.id}>
            <Grid md={12}>
                <FormControlLabel 
                    control={
                        <FieldCheckbox 
                            control={control}
                            name={`assignedPhoneNumbers.${index}.id`} 
                            value={phoneNumber.id}
                            defaultValue={''}
                            checked={checked}
                        />
                    } 
                    label={
                        <SoftBox display="flex" flexDirection="column" ml={3}>
                            <SoftTypography
                              variant="caption"
                              color="dark"
                              fontWeight="bold"
                              textTransform="capitalize"
                            >
                              {phoneNumber.name}
                            </SoftTypography>
                            <SoftTypography variant="caption" fontWeight="light" textTransform="capitalize" color='secondary'>
                                {format}
                            </SoftTypography>
                        </SoftBox>
                    }
                />
            </Grid>
        </Grid>
    );
}
export default PhoneNumbers;