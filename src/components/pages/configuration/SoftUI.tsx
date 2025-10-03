'use client';
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import softUIStore from "@/store/softUIStore";
import { Theme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import SoftButton from "@/components/SoftButton";
import { useState } from "react";
import Switch from "@mui/material/Switch";
import SaveIcon from '@mui/icons-material/Save';
import Home from '@/examples/Icons/Shop';
import Grow from "@mui/material/Grow";

const SoftUI = () => {
    const { setTransparentSidenav, setFixedNavbar, setMiniSidenav, setSidenavColor, miniSidenav, fixedNavbar, openConfigurator, transparentSidenav, sidenavColor } = softUIStore();
    const colors: ("info" | "primary" | "secondary" | "success" | "warning" | "error" | "dark")[] = ["primary", "dark", "info", "success", "warning", "error"];
    const [disabled] = useState(false);
    const handleTransparentSidenav = () => setTransparentSidenav(true);
    const handleWhiteSidenav = () => setTransparentSidenav(false);
    const handleMiniSidenav = () => setMiniSidenav(!miniSidenav);
    const handleFixedNavbar = () => setFixedNavbar(!fixedNavbar);
    const sidenavTypeButtonsStyles = ({
        functions: { pxToRem },
        boxShadows: { buttonBoxShadow },
      }: any) => ({
        height: pxToRem(42),
        boxShadow: buttonBoxShadow.main,
    
        "&:hover, &:focus": {
          opacity: 1,
        },
      });
    return (
      <Grow in>
        <Card>
            <SoftBox p={3} component="form" role="form">
                <SoftBox
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    flexDirection={{ xs: "column", sm: "row" }}
                >
                    <SoftBox display="flex" alignItems="center" mb={2}>
                        <Home size={"50px"} color="info"/>
                        <SoftBox ml={2} lineHeight={0}>
                            <SoftTypography variant="h5" fontWeight="bold">
                                Soft UI
                          </SoftTypography>
                            <SoftTypography variant="button" color="text" fontWeight="regular">
                                Dashboard
                            </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                </SoftBox>
                <Grid container>
                    <Grid md={3} p={1}>
                        <SoftBox>
                            <SoftTypography variant="h6">Colors</SoftTypography>
                            <SoftBox mb={0.5}>
                                {colors.map((color) => (
                                  <IconButton
                                    key={color}
                                    sx={
                                      ({ borders: { borderWidth }, palette: { white, dark }, transitions }: any) => ({
                                        width: "24px",
                                        height: "24px",
                                        padding: 0,
                                        border: `${borderWidth[1]} solid ${white.main}`,
                                        borderColor: sidenavColor === color && dark.main,
                                        transition: transitions.create("border-color", {
                                          easing: transitions.easing.sharp,
                                          duration: transitions.duration.shorter,
                                        }),
                                        backgroundImage: ({ functions: { linearGradient }, palette: { gradients } }) =>
                                          linearGradient(gradients[color].main, gradients[color].state),              
                                        "&:not(:last-child)": {
                                          mr: 1,
                                        },              
                                        "&:hover, &:focus, &:active": {
                                          borderColor: dark.main,
                                        },
                                      })
                                    }
                                    onClick={() => setSidenavColor(color)}
                                />
                                ))}
                            </SoftBox>
                        </SoftBox>
                    </Grid>
                    <Grid md={3} p={1}>
                        <SoftBox lineHeight={1}>
                            <SoftTypography variant="h6">Tipo Sidenav</SoftTypography>
                            <SoftTypography variant="button" color="text" fontWeight="regular">
                                Elija entre 2 tipos diferentes de sidenav.
                            </SoftTypography>
                            <SoftBox
                              sx={{
                                display: "flex",
                                mt: 2,
                              }}
                            >
                              <SoftButton
                                color={sidenavColor}
                                variant={transparentSidenav ? "gradient" : "outlined"}
                                onClick={handleTransparentSidenav}
                                disabled={disabled}
                                fullWidth
                                sx={{
                                  mr: 1,
                                  ...sidenavTypeButtonsStyles,
                                }}
                              >
                                Transparent
                              </SoftButton>
                              <SoftButton
                                color={sidenavColor}
                                variant={transparentSidenav ? "outlined" : "gradient"}
                                onClick={handleWhiteSidenav}
                                disabled={disabled}
                                fullWidth
                                sx={sidenavTypeButtonsStyles}
                              >
                                White
                              </SoftButton>
                            </SoftBox>
                        </SoftBox>
                    </Grid>
                    <Grid md={3} p={1}>
                        <SoftBox display="flex" flexDirection="column" alignItems={'center'}>
                            <SoftTypography variant="h6">Navbar Fixed</SoftTypography>
                            <Switch checked={fixedNavbar} onChange={handleFixedNavbar} />
                        </SoftBox>
                    </Grid>
                    <Grid md={3} p={1}>
                        <SoftBox display="flex" flexDirection="column" alignItems={'center'}>
                            <SoftTypography variant="h6">Sidenav Mini</SoftTypography>
                            <Switch checked={miniSidenav} onChange={handleMiniSidenav} />
                        </SoftBox>
                    </Grid>
                </Grid>
                <Grid container>
                    <Grid md={12}>
                    <SoftBox mt={3} width="100%" display="flex" justifyContent="end">
                    <SoftButton color={'info'} variant='contained' type="submit" size="small">
                        <SaveIcon/>
                        &nbsp;&nbsp;
                        Guardar
                    </SoftButton>
                </SoftBox>
                    </Grid>
                </Grid>
            </SoftBox>
        </Card>
        </Grow>
    );
}
export default SoftUI;