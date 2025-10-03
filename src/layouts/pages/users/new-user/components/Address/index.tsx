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

import { SyntheticEvent, useState } from "react";

// prop-type is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid2";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftInput from "@/components/SoftInput";

// NewUser page components
import FormField from "@/layouts/pages/users/new-user/components/FormField";
interface AddressProps {
  formData: {
    formField: {
      address1: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
      address2: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
      city: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
      zip: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
    };
    values: {
      address1: string;
      address2: string;
      city: string;
      zip: string;
    };
    errors: {
      address1: boolean;
      city: boolean;
      zip: boolean;
    };
    touched: {
      address1: boolean;
      city: boolean;
      zip: boolean;
    };
  };

}
const Address = ({ formData }: AddressProps) => {
  const [state, setState] = useState("...");
  const { formField, values, errors, touched } = formData;
  const { address1, address2, city, zip } = formField;
  const { address1: address1V, address2: address2V, city: cityV, zip: zipV } = values;

  const handleSetState = (event: any) => setState(event.target.value);

  return (
    <SoftBox>
      <SoftTypography variant="h5" fontWeight="bold">
        Address
      </SoftTypography>
      <SoftBox mt={1.625}>
        <Grid container spacing={3}>
          <Grid size={{xs:12}} >
            {/*<FormField
              type={address1.type}
              label={address1.label}
              name={address1.name}
              value={address1V}
              placeholder={address1.placeholder}
              error={errors.address1 && touched.address1}
              success={address1V.length > 0 && !errors.address1}
            />*/}
          </Grid>
          <Grid columns={{xs:12}} >
            <SoftBox mt={-1.625}>
              {/*<FormField
                type={address2.type}
                label={address2.label}
                name={address2.name}
                value={address2V}
                placeholder={address2.placeholder}
              />*/}
            </SoftBox>
          </Grid>
        </Grid>
        <Grid container spacing={3}>
          <Grid columns={{xs:12, sm:6}}>
            {/*<FormField
              type={city.type}
              label={city.label}
              name={city.name}
              value={cityV}
              placeholder={city.placeholder}
              error={errors.city && touched.city}
              success={cityV.length > 0 && !errors.city}
            />*/}
          </Grid>
          <Grid columns={{xs:6, sm:3}} >
            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
              <SoftTypography
                component="label"
                variant="caption"
                fontWeight="bold"
                textTransform="capitalize"
              >
                State
              </SoftTypography>
            </SoftBox>
            <Select input={<SoftInput />} value={state} onChange={handleSetState}>
              <MenuItem value="...">...</MenuItem>
              <MenuItem value="10">Hello 10</MenuItem>
              <MenuItem value="11">Hello 11</MenuItem>
              <MenuItem value="12">Hello 12</MenuItem>
            </Select>
          </Grid>
          <Grid columns={{xs:6, sm:3}}>
            {/*<FormField
              type={zip.type}
              label={zip.label}
              name={zip.name}
              value={zipV}
              placeholder={zip.placeholder}
              error={errors.zip && touched.zip}
              success={zipV.length > 0 && !errors.zip}
            />*/}
          </Grid>
        </Grid>
      </SoftBox>
    </SoftBox>
  );
}

export default Address;
