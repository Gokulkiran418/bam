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
interface ProfileProps {
  formData: {
    formField: {
      publicEmail: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
      bio: {
        type: string;
        label: string;
        name: string;
        placeholder: string;
      };
    };
    values: {
      publicEmail: string;
      bio: string;
    };
  };

}
const Profile = ({ formData }: ProfileProps) => {
  const { formField, values } = formData;
  const { publicEmail, bio } = formField;
  const { publicEmail: publicEmailV, bio: bioV } = values;

  return (
    <SoftBox>
      <SoftTypography variant="h5" fontWeight="bold">
        Profile
      </SoftTypography>
      <SoftBox mt={1.625}>
        <Grid container spacing={1}>
          <Grid columns={{xs:12}} >
            {/*<FormField
              type={publicEmail.type}
              label={publicEmail.label}
              name={publicEmail.name}
              value={publicEmailV}
              placeholder={publicEmail.placeholder}
            />*/}
          </Grid>
          <Grid columns={{xs:12}} >
            {/*<FormField
              type={bio.type}
              label={bio.label}
              name={bio.name}
              value={bioV}
              placeholder={bio.placeholder}
              multiline
              rows={5}
            />*/}
          </Grid>
        </Grid>
      </SoftBox>
    </SoftBox>
  );
}


export default Profile;
