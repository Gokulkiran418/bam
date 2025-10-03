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
'use client';

import { useState, useEffect } from "react";

// react-router components
//import { useLocation, Link } from "react-router-dom";
import Image from "next/image";
import { usePathname, useRouter} from 'next/navigation'
// @mui core components
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
//import Icon from "@mui/material/Icon";
import { Theme } from '@mui/material/styles';

//Soft UI Icons
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// Soft UI Dashboard PRO React example components
import Breadcrumbs from "@/examples/Breadcrumbs";

// Custom styles for DashboardNavbar
import {
  navbar,
  navbarContainer,
  navbarRow,
  navbarIconButton,
  navbarDesktopMenu,
  navbarMobileMenu,
} from "@/examples/Navbars/DashboardNavbar/styles";

// Soft UI Dashboard PRO React context
import useSoftUIStore from "@/store/softUIStore";
import useAuthStore from "@/store/authStore";
// Images
import MenuItem from "@mui/material/MenuItem";
import { menuItem } from "@/examples/Items/NotificationItem/styles";
import { deleteCookie } from "@/actions/Cookies";
import SoftDotBadge from "@/components/SoftAvatar/SoftDotBadge";
import SoftAvatar from "@/components/SoftAvatar";
import { db } from "@/indexDb/db";
import ToggleThemeButton from "@/components/ToggleThemeButton";
interface IDashboardNavbarProps {
  absolute?: boolean;
  light?: boolean;
  isMini?: boolean;
}
const DashboardNavbar=({ absolute=false, light=false, isMini=false }: IDashboardNavbarProps)=> {
  const [navbarType, setNavbarType] = useState<'fixed' | 'absolute' | 'sticky' | 'static' | 'relative'| undefined>();  
  const {setMiniSidenav, setTransparentNavbar, miniSidenav, transparentNavbar, fixedNavbar, darkMode } = useSoftUIStore();  
  const [openMenuAuth, setOpenMenuAuth] = useState< HTMLAnchorElement|boolean>(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, setUser, setToken  } = useAuthStore();
  // Build route breadcrumbs, hiding dynamic ids for Cliente detail pages
  const rawRoute = pathname.split("/").slice(1);
  let route = rawRoute;
  let title = rawRoute[rawRoute.length - 1] || "";
  // For paths like /Cliente/[id] or /Cliente/[id]/..., drop the id segment from breadcrumbs and title
  if (rawRoute.length >= 2 && rawRoute[0] === "Cliente") {
    // Remove the id segment at index 1
    route = ["Cliente", ...rawRoute.slice(2)];
    // If nothing else after Cliente, set title to Cliente; otherwise use the last non-id segment
    title = route[route.length - 1] || "Cliente";
  }
  useEffect(() => {
    // Setting the navbar type
    if (fixedNavbar) {
      setNavbarType("sticky");
    } else {
      setNavbarType("static");
    }

    // A function that sets the transparent state of the navbar.
    function handleTransparentNavbar() {
      setTransparentNavbar((fixedNavbar && window.scrollY === 0) || !fixedNavbar);
    }

    /** 
     The event listener that's calling the handleTransparentNavbar function when 
     scrolling the window.
    */
    window.addEventListener("scroll", handleTransparentNavbar);

    // Call the handleTransparentNavbar function to set the state with the initial value.
    handleTransparentNavbar();

    // Remove event listener on cleanup
    return () => window.removeEventListener("scroll", handleTransparentNavbar);
  }, [fixedNavbar, setTransparentNavbar]);

  const handleMiniSidenav = () => setMiniSidenav(!miniSidenav);  
  
  const handleOpenMenuAuth = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => setOpenMenuAuth(e.currentTarget);
  
  const handleCloseMenuAuth = () => setOpenMenuAuth(false);
  const handleLogout = () => {
    setUser(undefined);
    setToken(undefined);
    db.phoneNumbers.clear();
    Promise.all([
      deleteCookie('jwt'),
      deleteCookie('user')
    ]).then(()=>{
      router.push('/Auth/Login');
    });
  };
  //render menu auth
  const renderMenuAuth = () => (
    <Menu
      anchorEl={openMenuAuth as HTMLAnchorElement}      
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
      open={Boolean(openMenuAuth)}
      onClose={handleCloseMenuAuth}
      sx={{ mt: 2 }}
    >
      <MenuItem  sx={(theme: Theme) => menuItem(theme)} onClick={handleLogout}>
          <SoftBox
            width="2.25rem"
            mt={0.25}
            mr={1}
            mb={0.25}
            borderRadius="lg"
          >
            <PowerSettingsNewIcon fontSize="small" />
          </SoftBox>
          <SoftBox>Cerrar sesión</SoftBox>
        </MenuItem>
    </Menu>
  );
  const AvatarName = ()=>{
    if(user != undefined)
    {
      const N= user.name  && user.name.length>0?user.name[0]:'';
      const L= user.lastName && user.lastName.length>0?user.lastName[0]:'';
      return `${N}${L}`;
    }    
    return '';
    
  }
  return (
    <AppBar
      position={absolute ? "absolute" : navbarType}
      color="inherit"
      sx={(theme) => navbar(theme, { transparentNavbar, absolute, light, darkMode })}
    >
      <Toolbar sx={(theme) => navbarContainer(theme)}>
        <SoftBox color="dark" mb={{ xs: 1, md: 0 }} sx={(theme: Theme) => navbarRow(theme, { isMini })}>
          <Breadcrumbs icon={<HomeIcon/>} title={title} route={route} light={light} />
          { 
            miniSidenav ? 
              <MenuOpenIcon fontSize="medium" sx={navbarMobileMenu} onClick={handleMiniSidenav} color={darkMode? 'light': light?"white":"dark" as any}/> 
            : 
              <MenuIcon fontSize="medium" sx={navbarDesktopMenu} onClick={handleMiniSidenav}  color={darkMode? 'light': light?"white":"dark" as any}/>
          }          
        </SoftBox>
        {isMini ? null : (
          <SoftBox sx={(theme: Theme) => navbarRow(theme, { isMini })}>
            <SoftBox pr={1}>
              <ToggleThemeButton/>
            </SoftBox>
            <SoftBox color={darkMode? 'light' : light ? "white" : "dark"}>
            
              <IconButton 
                size="small"
                sx={navbarIconButton} 
                aria-controls="notification-menu"
                aria-haspopup="true"
                href="#"
                onClick={handleOpenMenuAuth}
              >
                <SoftDotBadge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    variant="dot"
                >
                    <SoftAvatar 
                      bgColor={user?.bgColor??"info"} 
                      color={(user?.bgColor=="light" || user?.bgColor=="transparent")? "dark":undefined} 
                      size={"sm"}
                    >
                      {AvatarName()}
                    </SoftAvatar>                    
                </SoftDotBadge>
                <SoftTypography
                  variant="button"
                  fontWeight="medium"
                  color={darkMode? 'light': light ? "white" : "dark"}
                >
                  { user && `${user.name}, ${user.lastName}` }
                </SoftTypography>
              </IconButton>
              {renderMenuAuth()}
              <IconButton
                size="small"
                className="text-dark"
                sx={navbarMobileMenu}
                onClick={handleMiniSidenav}
              >
                { 
                  miniSidenav ? 
                    <MenuOpenIcon fontSize="medium" className={darkMode ? 'light' : light ? "text-white" : "text-dark"} sx={navbarDesktopMenu} onClick={handleMiniSidenav}/>
                  : 
                    <MenuIcon fontSize="medium"   className={darkMode ? 'light' : light ? "text-white" : "text-dark"} sx={navbarDesktopMenu} onClick={handleMiniSidenav}/>
                }
              </IconButton>
            </SoftBox>
          </SoftBox>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default DashboardNavbar;
