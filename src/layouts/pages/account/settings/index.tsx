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

// Settings page components
import BaseLayout from "@/layouts/pages/account/components/BaseLayout";
import Sidenav from "@/layouts/pages/account/settings/components/Sidenav";
import Header from "@/layouts/pages/account/settings/components/Header";
import BasicInfo from "@/layouts/pages/account/settings/components/BasicInfo";
import ChangePassword from "@/layouts/pages/account/settings/components/ChangePassword";
import Authentication from "@/layouts/pages/account/settings/components/Authentication";
import Accounts from "@/layouts/pages/account/settings/components/Accounts";
import Notifications from "@/layouts/pages/account/settings/components/Notifications";
import Sessions from "@/layouts/pages/account/settings/components/Sessions";
import DeleteAccount from "@/layouts/pages/account/settings/components/DeleteAccount";

const Settings = () => {
  return (
    <BaseLayout>
      <SoftBox mt={4}>
        <Grid container spacing={3}>
          <Grid columns={{xs:12, lg:3}}>
            <Sidenav />
          </Grid>
          <Grid columns={{xs:12, lg:9}}>
            <SoftBox mb={3}>
              <Grid container spacing={3}>
                <Grid columns={{xs:12}}>
                  <Header />
                </Grid>
                <Grid columns={{xs:12}}>
                  <BasicInfo />
                </Grid>
                <Grid columns={{xs:12}}>
                  <ChangePassword />
                </Grid>
                <Grid columns={{xs:12}}>
                  <Authentication />
                </Grid>
                <Grid columns={{xs:12}}>
                  <Accounts />
                </Grid>
                <Grid columns={{xs:12}}>
                  <Notifications />
                </Grid>
                <Grid columns={{xs:12}}>
                  <Sessions />
                </Grid>
                <Grid columns={{xs:12}}>
                  <DeleteAccount />
                </Grid>
              </Grid>
            </SoftBox>
          </Grid>
        </Grid>
      </SoftBox>
    </BaseLayout>
  );
}

export default Settings;
