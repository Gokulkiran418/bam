'use client';
//React
import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
//Mui Components
import { Card, RadioGroup, FormControlLabel, Radio, Fade, CircularProgress } from "@mui/material";
import Grid from "@mui/material/Grid2";
//icons
import SaveIcon from '@mui/icons-material/Save';
import SpaceShip from "@/examples/Icons/SpaceShip";
//Images
import SignInIllustration from "@/assets/images/layout/signInIllustration.png";
import SignInCover from "@/assets/images/layout/signInCover.png";
import SignInBasic from "@/assets/images/layout/signInBasic.png";
import { Configuration } from "@/models";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import SoftButton from "@/components/SoftButton";
import Fetch from "@/tools/fetch";



interface LayoutProps {
  configurations: Configuration;
}
const Layout = (props: LayoutProps) => {
  const [ saving, setSaving ] = useState(false);
  const [ modalToggle, setModalToggle ] = useState(false);
  const { control, handleSubmit, formState: { errors } } = useForm<Configuration>({
    defaultValues: props.configurations,
    values: props.configurations,
    //resolver: valibotResolver(schema),
  });
  console.log(props)
  const onSubmit: SubmitHandler<{ value: string }> = async (data: { value: string }) => {
    setSaving(true);
    console.log(data);
    Fetch({ url: '/api/Configuration/UpdateLayout', method: 'POST', body: JSON.stringify(data) }).then(async (response) => {
      if (response.ok) {
        
      }
    }).catch((error) => {
      console.log(error)
    }).finally(() => {
      setSaving(false);
    });
  }
  return (
    <Card id="layout">      
      <SoftBox p={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
        <SoftBox
            display="flex"
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            flexDirection={{ xs: "column", sm: "row" }}
        >
            <SoftBox display="flex" alignItems="center" mb={2}>
                <SpaceShip size={"50px"} color="dark"/>
                <SoftBox ml={2} lineHeight={0}>
                    <SoftTypography variant="h5" fontWeight="bold">
                        Layout
                  </SoftTypography>
                    <SoftTypography variant="button" color="text" fontWeight="regular">
                        Dashboard
                    </SoftTypography>
                </SoftBox>
            </SoftBox>
        </SoftBox>
        <Grid container>
          <Controller
            control={control}
            name="value"
            render={({ field }) => (
              <RadioGroup row sx={{ width: '100%' }} {...field}>
                <Grid size={4} p={1}>
                  <SoftBox display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                    <FormControlLabel
                      value="Illustration"
                      control={<Radio />}
                      label="Illustration"
                    />
                    <Image src={SignInIllustration} alt="Whatsapp Logo" unoptimized style={{ width: '100%', height: 'auto' }} onClick={() => setModalToggle(!modalToggle)} />
                    <Lightbox
                        open={modalToggle}
                        close={() => setModalToggle(!modalToggle)}
                        slides={[
                            { src: SignInIllustration.src},
                        ]}
                    />
                  </SoftBox>
                </Grid>
                <Grid size={4} p={1}>
                  <SoftBox display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                    <FormControlLabel
                      value="Cover"
                      control={<Radio />}
                      label="Cover"
                    />
                    <Image src={SignInCover} alt="Whatsapp Logo" unoptimized style={{ width: '100%', height: 'auto' }} />
                  </SoftBox>
                </Grid>
                <Grid size={4} p={1}>
                  <SoftBox display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                    <FormControlLabel
                      value="Basic"
                      control={<Radio />}
                      label="Basic"
                    />
                    <Image src={SignInBasic} alt="Whatsapp Logo" unoptimized style={{ width: '100%', height: 'auto' }} />
                  </SoftBox>
                </Grid>
              </RadioGroup>
            )}
          />
        </Grid>
        <Grid container>
          <SoftBox mt={3} width="100%" display="flex" justifyContent="end">
            <SoftButton color={'info'} variant='contained' type="submit" size="small">
                <Fade in={saving}>
                    <CircularProgress color="inherit" size={"20px"} />
                </Fade>                               
                {
                    !saving && (
                        <SaveIcon/>
                    )
                }
                &nbsp;&nbsp;
                Guardar
            </SoftButton>
          </SoftBox>  
        </Grid>
      </SoftBox>
    </Card>

  );
}
export default Layout;
