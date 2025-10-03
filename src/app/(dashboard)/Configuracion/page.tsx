'use client';

import { useEffect, useState } from 'react';
//Soft UI Components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import TelnyxLogo from "@/examples/Icons/Telnyx";
import SpaceShip from "@/examples/Icons/SpaceShip";
import Home from "@/examples/Icons/Shop";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid2";
import { Theme } from "@mui/material/styles";


//img
import TwilioLogo from "@/assets/images/logos/twilio.svg";
import WhatsappLogo from "@/assets/images/logos/whatsapp.svg";

import Layout from '@/components/pages/configuration/Layout';
import { Configuration } from '@/models'
import Fetch from '@/tools/fetch';
//Soft UI Components
import SoftAvatar from '@/components/SoftAvatar';
//Components
import Twilio from '@/components/pages/configuration/Twilio';
import Telnyx from '@/components/pages/configuration/Telnyx';
import SoftUI from '@/components/pages/configuration/SoftUI';

import SkeletonSoftUI from '@/components/pages/configuration/SkeletonSoftUI';
import Email from '@/components/pages/configuration/Email';
const ConfigPage = () => {
  const [ loading, setLoading ] = useState(true);
  
  const [configurations, setConfigurations] = useState<Configuration[]>([]);
  
  useEffect(() => {
    Fetch({ url: '/api/Configuration/All' }).then(async (response) => {
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        setConfigurations(data);
      }
    }).catch((error) => {
      console.log(error)
    }).finally(() => {
      setLoading(false);
    });
  }, [])
  return (
    <SoftBox pt={2} pb={3}>
      <Grid container>
        <Grid size={{xs:12, md:3}} p={1}>
          <SoftBox mb={3}>
            <Card
              sx={{
                borderRadius: ({ borders: { borderRadius } }) => borderRadius.lg,
                //position: "fixed",
                //top: "122px",
                //width: "22%",
              }}
            >
              <SoftBox
                component="ul"
                display="flex"
                flexDirection="column"
                p={2}
                m={0}
                sx={{ listStyle: "none" }}
              >
                <SoftBox component="li" pt={1}>
                  <SoftTypography
                    component="a"
                    href={`/Configuracion#${""}`}
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    textTransform="capitalize"
                    sx={({
                      borders: { borderRadius },
                      functions: { pxToRem },
                      palette: { light },
                      transitions,
                    }: Theme) => ({
                      display: "flex",
                      alignItems: "center",
                      borderRadius: borderRadius.md,
                      padding: `${pxToRem(10)} ${pxToRem(16)}`,
                      transition: transitions.create("background-color", {
                        easing: transitions.easing.easeInOut,
                        duration: transitions.duration.shorter,
                      }),
                      "&:hover": {
                        backgroundColor: light.main,
                      },
                    })}
                  >
                    <SoftBox mr={1.5} lineHeight={1}>
                      <Home color="info" size="30px" />
                    </SoftBox>
                    Dashboard
                  </SoftTypography>
                </SoftBox>
                <SoftBox component="li" pt={1}>
                  <SoftTypography
                    component="a"
                    href={`/Configuracion#${"Telnyx"}`}
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    textTransform="capitalize"
                    sx={({
                      borders: { borderRadius },
                      functions: { pxToRem },
                      palette: { light },
                      transitions,
                    }: Theme) => ({
                      display: "flex",
                      alignItems: "center",
                      borderRadius: borderRadius.md,
                      padding: `${pxToRem(10)} ${pxToRem(16)}`,
                      transition: transitions.create("background-color", {
                        easing: transitions.easing.easeInOut,
                        duration: transitions.duration.shorter,
                      }),
                      "&:hover": {
                        backgroundColor: light.main,
                      },
                    })}
                  >
                    <SoftBox mr={1.5} lineHeight={1}>
                      <TelnyxLogo color="dark" size="30px" />
                    </SoftBox>
                    Telnyx
                  </SoftTypography>
                </SoftBox>                
                <SoftBox component="li" pt={1}>
                  <SoftTypography
                    component="a"
                    href={`/Configuracion#${"whatsapp"}`}
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    textTransform="capitalize"
                    sx={({
                      borders: { borderRadius },
                      functions: { pxToRem },
                      palette: { light },
                      transitions,
                    }: Theme) => ({
                      display: "flex",
                      alignItems: "center",
                      borderRadius: borderRadius.md,
                      padding: `${pxToRem(10)} ${pxToRem(16)}`,
                      transition: transitions.create("background-color", {
                        easing: transitions.easing.easeInOut,
                        duration: transitions.duration.shorter,
                      }),
                      "&:hover": {
                        backgroundColor: light.main,
                      },
                    })}
                  >
                    <SoftBox mr={1.5} lineHeight={1}>
                      <SoftBox component="img" src={WhatsappLogo.src} alt="Whatsapp Logo" width="2rem" />
                    </SoftBox>
                    Whatsapp
                  </SoftTypography>
                </SoftBox>
                <SoftBox component="li" pt={1}>
                  <SoftTypography
                    component="a"
                    href={`/Configuracion#${"twilio"}`}
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    textTransform="capitalize"
                    sx={({
                      borders: { borderRadius },
                      functions: { pxToRem },
                      palette: { light },
                      transitions,
                    }: Theme) => ({
                      display: "flex",
                      alignItems: "center",
                      borderRadius: borderRadius.md,
                      padding: `${pxToRem(10)} ${pxToRem(16)}`,
                      transition: transitions.create("background-color", {
                        easing: transitions.easing.easeInOut,
                        duration: transitions.duration.shorter,
                      }),
                      "&:hover": {
                        backgroundColor: light.main,
                      },
                    })}
                  >
                    <SoftBox mr={1.5} lineHeight={1}>
                      <SoftBox component="img" src={TwilioLogo.src} alt="Twilio Logo" width="2rem" />
                    </SoftBox>
                    Twilio
                  </SoftTypography>
                </SoftBox>
                <SoftBox component="li" pt={1}>
                  <SoftTypography
                    component="a"
                    href={`/Configuracion#${"Layout"}`}
                    variant="button"
                    fontWeight="regular"
                    color="text"
                    textTransform="capitalize"
                    sx={({
                      borders: { borderRadius },
                      functions: { pxToRem },
                      palette: { light },
                      transitions,
                    }: Theme) => ({
                      display: "flex",
                      alignItems: "center",
                      borderRadius: borderRadius.md,
                      padding: `${pxToRem(10)} ${pxToRem(16)}`,
                      transition: transitions.create("background-color", {
                        easing: transitions.easing.easeInOut,
                        duration: transitions.duration.shorter,
                      }),
                      "&:hover": {
                        backgroundColor: light.main,
                      },
                    })}
                  >
                    <SoftBox mr={1.5} lineHeight={1}>
                      <SpaceShip size={"2rem"} />
                    </SoftBox>
                    Layout
                  </SoftTypography>
                </SoftBox>

              </SoftBox>
            </Card>
          </SoftBox>
        </Grid>
        <Grid size={{xs:12, md:9}}>
          <Grid container>
            <Grid size={12} p={1}>
              {
                loading ? <SkeletonSoftUI /> : <SoftUI/>
              }
              
              
            </Grid>
          </Grid>
          <Grid container>
            <Grid size={12} p={1}>
              
              <Telnyx/>
            </Grid>
          </Grid>
          <Grid container>
            <Grid size={6} p={1}>
              <Card>
              <SoftBox p={3} component="form" role="form">
                  <SoftBox
                      display="flex"
                      justifyContent="space-between"
                      alignItems={{ xs: "flex-start", sm: "center" }}
                      flexDirection={{ xs: "column", sm: "row" }}
                  >
                      <SoftBox display="flex" alignItems="center">
                          <SoftAvatar src={WhatsappLogo.src} alt="Twilio logo" variant="rounded" />
                          <SoftBox ml={2} lineHeight={0}>
                              <SoftTypography variant="h5" fontWeight="bold">
                                  Whatsapp
                            </SoftTypography>
                              <SoftTypography variant="button" color="text" fontWeight="regular">
                                  API
                            </SoftTypography>
                          </SoftBox>
                      </SoftBox>
                  </SoftBox>
                </SoftBox>
              </Card>  
            </Grid>
            <Grid size={6} p={1}>
              <Twilio configurations={configurations.filter(x=>x.name=="sid_twilio" || x.name=="token_twilio")} />
            </Grid>
          </Grid>
          <Grid container>
              <Grid size={12} p={1}>
                <Email/>
              </Grid>
          </Grid>
          <Grid container>            
            <Grid size={12} p={1}>
              { 
                loading ? null : <Layout configurations={configurations.find(x => x.name == "layout")!} />
              }
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </SoftBox>
  );
}
export default ConfigPage;
