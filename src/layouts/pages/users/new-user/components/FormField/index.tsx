/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.2
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/


// formik components
//import { ErrorMessage, Field } from "formik";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import FieldInput from "@/components/Fields/FieldInput";

interface FormFieldProps {
  label: string;
  name: string;
  control: any;
  error: string | null;
  [key: string]: any;
}
const FormField = ({ label, name, control, error, ...rest }: FormFieldProps) => {
  return (
    <SoftBox mb={1.5}>
      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
        <SoftTypography
          component="label"
          variant="caption"
          fontWeight="bold"
          textTransform="capitalize"
        >
          {label}
        </SoftTypography>
      </SoftBox>
      <FieldInput control={control} name={name} {...rest}/>
      <SoftBox mt={0.75}>
        <SoftTypography component="div" variant="caption" color="error">
          {error}
        </SoftTypography>
      </SoftBox>
    </SoftBox>
  );
}

export default FormField;
