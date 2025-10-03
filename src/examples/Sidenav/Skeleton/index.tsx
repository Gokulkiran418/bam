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

import { useEffect } from "react";
import Link from "next/link";

// @mui material components
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import { Theme } from '@mui/material/styles';
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Skeleton from "@mui/material/Skeleton";
//import Link from "@mui/material/Link";
//icons
import CloseIcon from '@mui/icons-material/Close';

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// Custom styles for the Sidenav
import SidenavRoot from "@/examples/Sidenav/SidenavRoot";
import sidenavLogoLabel from "@/examples/Sidenav/styles/sidenav";

// Soft UI Dashboard PRO React context
import useSoftUIStore from "@/store/softUIStore";
import {
    collapseItem,
    collapseIconBox,
} from "@/examples/Sidenav/styles/sidenavCollapse";
interface ISidenavProps {
    color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
    brand?: string;
    brandName: string;

}
function Sidenav({ color = "info", brand = "", brandName, ...rest }: ISidenavProps) {
    
    const { setMiniSidenav, miniSidenav, transparentSidenav } = useSoftUIStore();    
    const closeSidenav = () => setMiniSidenav(true);

    useEffect(() => {
        // A function that sets the mini state of the sidenav.
        function handleMiniSidenav() {
            setMiniSidenav(window.innerWidth < 1200);
        }

        /** 
         The event listener that's calling the handleMiniSidenav function when resizing the window.
        */
        window.addEventListener("resize", handleMiniSidenav);

        // Call the handleMiniSidenav function to set the state with the initial value.
        handleMiniSidenav();

        // Remove event listener on cleanup
        return () => window.removeEventListener("resize", handleMiniSidenav);
    }, [ setMiniSidenav]);
    return (
        <SidenavRoot {...rest} variant="permanent" ownerState={{ transparentSidenav, miniSidenav }}>
            <SoftBox pt={3} pb={1} px={4} textAlign="center">
                <SoftBox
                    display={{ xs: "block", xl: "none" }}
                    position="absolute"
                    top={0}
                    right={0}
                    p={1.625}
                    onClick={closeSidenav}
                    sx={{ cursor: "pointer" }}
                >
                    <SoftTypography variant="h6" color="secondary">
                        <CloseIcon />
                    </SoftTypography>
                </SoftBox>
                <SoftBox component={Link} href="/" display="flex" alignItems="center">
                    {brand && <SoftBox component="img" src={brand} alt="Soft UI Logo" width="2rem" />}
                    <SoftBox
                        width={!brandName && "100%"}
                        sx={(theme: Theme) => sidenavLogoLabel(theme, { miniSidenav })}
                    >
                        <SoftTypography component="h6" variant="button" fontWeight="medium">
                            {brandName}
                        </SoftTypography>
                    </SoftBox>
                </SoftBox>
            </SoftBox>
            <Divider />
            <List>
                {
                    new Array(10).fill(null).map((_, index) => (
                        <ListItem key={index}>
                            <SoftBox {...rest} sx={(theme: Theme) => collapseItem(theme, { active: false, transparentSidenav, darkMode: false })}>
                                <ListItemIcon
                                    sx={(theme) => collapseIconBox(theme, { active: false, transparentSidenav, sidenavColor: 'success', darkMode: false })}
                                >
                                    <Skeleton variant="rounded" width={'2rem'} height={'2rem'} />
                                </ListItemIcon>
                                <Skeleton variant="text" width={'100%'} height={32} style={{ marginLeft: '20px' }} />
                            </SoftBox>
                        </ListItem>
                    ))
                }
            </List>
            <SoftBox pt={2} my={2} mx={2}>
            </SoftBox>
        </SidenavRoot>
    );
}
export default Sidenav;