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

// @mui material components
import Grid from "@mui/material/Grid2";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// NewUser page components
import FormField from "@/layouts/pages/users/new-user/components/FormField";
interface SocialsProps {
  formData: {
    formField: {
      twitter: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
      facebook: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
      instagram: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
    };
    values: {
      twitter: string;
      facebook: string;
      instagram: string;
    };
    errors: {
      twitter: string;
      facebook: string;
      instagram: string;
    };
    touched: {
      twitter: boolean;
      facebook: boolean;
      instagram: boolean;
    };
  };

}
const Socials = ({ formData }: SocialsProps) => {
  const { formField, values, errors, touched } = formData;
  const { twitter, facebook, instagram } = formField;
  const { twitter: twitterV, facebook: facebookV, instagram: instagramV } = values;

  return (
    <SoftBox>
      <SoftTypography variant="h5" fontWeight="bold">
        Socials
      </SoftTypography>
      <SoftBox mt={1.625}>
        <Grid container spacing={1}>
          <Grid columns={{xs:12}}>
            {/*<FormField
              type={twitter.type}
              label={twitter.label}
              name={twitter.name}
              value={twitterV}
              placeholder={twitter.placeholder}
              error={errors.twitter && touched.twitter}
              success={twitterV.length > 0 && !errors.twitter}
            />*/}
          </Grid>
          <Grid columns={{xs:12}}>
            {/*<FormField
              type={facebook.type}
              label={facebook.label}
              name={facebook.name}
              value={facebookV}
              placeholder={facebook.placeholder}
            />*/}
          </Grid>
          <Grid columns={{xs:12}}>
            {/*<FormField
              type={instagram.type}
              label={instagram.label}
              name={instagram.name}
              value={instagramV}
              placeholder={instagram.placeholder}
            />*/}
          </Grid>
        </Grid>
      </SoftBox>
    </SoftBox>
  );
}

export default Socials;
