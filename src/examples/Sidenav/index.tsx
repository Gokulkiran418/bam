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

import { useEffect, useState } from "react";

// react-router-dom components
import { usePathname } from 'next/navigation'
import Link from "next/link";

// @mui material components
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import { Theme } from '@mui/material/styles';
//import Link from "@mui/material/Link";
//icons
import CloseIcon from '@mui/icons-material/Close';

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
// Soft UI Dashboard PRO React example components
import SidenavCollapse from "@/examples/Sidenav/SidenavCollapse";
import SidenavList from "@/examples/Sidenav/SidenavList";
import SidenavItem from "@/examples/Sidenav/SidenavItem";
import SidenavCard from "@/examples/Sidenav/SidenavCard";

// Custom styles for the Sidenav
import SidenavRoot from "@/examples/Sidenav/SidenavRoot";
import sidenavLogoLabel from "@/examples/Sidenav/styles/sidenav";

// Soft UI Dashboard PRO React context
import useSoftUIStore from "@/store/softUIStore";
import { Route } from "@/models/Route";
import { Grow } from "@mui/material";
//import { useSoftUIController, setMiniSidenav } from "context";
interface ISidenavProps {
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
  brand?: string;
  brandName: string;
  routes: Route[];
  [key: string]: any;

}
function Sidenav({ color = "info", brand = "", brandName, routes, ...rest }: ISidenavProps) {
  const [openCollapse, setOpenCollapse] = useState<boolean | string>(false);
  const [openNestedCollapse, setOpenNestedCollapse] = useState<boolean | string>(false);
  const { setMiniSidenav, miniSidenav, transparentSidenav } = useSoftUIStore();
  const pathname = usePathname();
  const collapseName = pathname.split("/").slice(1)[0];
  const itemName = pathname.split("/").slice(1)[1];
  const closeSidenav = () => setMiniSidenav(true);

  useEffect(() => {
    // A function that sets the mini state of the sidenav.
    function handleMiniSidenav() {
      if (typeof window !== 'undefined') {
        setMiniSidenav(window.innerWidth < 1200);
      }
    }

    /** 
     The event listener that's calling the handleMiniSidenav function when resizing the window.
    */
    if (typeof window !== 'undefined') {
      window.addEventListener("resize", handleMiniSidenav);
      
      // Call the handleMiniSidenav function to set the state with the initial value.
      handleMiniSidenav();
    }

    // Remove event listener on cleanup
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener("resize", handleMiniSidenav);
      }
    };
  }, [pathname, setMiniSidenav]);

  // Render all the nested collapse items from the routes.js
  const renderNestedCollapse = (collapse: Route[]) => {

    const template = collapse.map(({ name, key, href, id }) =>
      href && (
        <Link
          key={id}
          href={`${href}`}
          target="_blank"
          rel="noreferrer"
          style={{ 'cursor': 'pointer' }}
        >
          <SidenavItem name={name!} nested />
        </Link>
      )
    );
    return template;
  };

  // Render the all the collapses from the routes.js
  const renderCollapse = (collapses: Route[]) =>
    collapses.map(({ name, collapse, href, key, id }) => {
      let returnValue;

      if (collapse) {
        returnValue = (
          <SidenavItem
            key={id}
            name={name!}
            active={key === itemName}
            open={openNestedCollapse === name}
            onClick={() =>
              openNestedCollapse === name
                ? setOpenNestedCollapse(false)
                : setOpenNestedCollapse(name!)
            }
          >
            {renderNestedCollapse(collapse)}
          </SidenavItem>
        );
      } else {
        returnValue = href && (
          <Link
            href={href}
            key={id}
            style={{ 'cursor': 'pointer' }}
          >
            <SidenavItem name={name!} active={key === itemName} />
          </Link>
        );
      }
      return <SidenavList key={id}>{returnValue}</SidenavList>;
    });
  // Render all the routes from the routes.js (All the visible items on the Sidenav)
  const renderRoutes = routes.map(({ type, name, icon, title, collapse, noCollapse, key, href, id }: Route) => {
    let returnValue;

    if (type === "collapse") {
      if (href) {
        returnValue = (
          <Link
            href={href}
            key={id}
            style={{ 'cursor': 'pointer' }}
          >
            <SidenavCollapse
              name={name!}
              icon={icon}
              active={key === collapseName}
              noCollapse={noCollapse}
            />
          </Link>
        );
      } else if (noCollapse && href) {
        returnValue = (
          <Link href={href} key={id} style={{ 'cursor': 'pointer' }}>
            <SidenavCollapse
              name={name!}
              icon={icon}
              noCollapse={noCollapse}
              active={key === collapseName}
            >
              {collapse ? renderCollapse(collapse) : null}
            </SidenavCollapse>
          </Link>
        );
      } else {
        returnValue = (
          <SidenavCollapse
            key={id}
            name={name!}
            icon={icon}
            active={key === collapseName}
            open={openCollapse === key}
            onClick={() => (openCollapse === key ? setOpenCollapse(false) : setOpenCollapse(key))}
          >
            {collapse ? renderCollapse(collapse) : null}
          </SidenavCollapse>
        );
      }
    } else if (type === "title") {
      returnValue = (
        <SoftTypography
          key={id}
          display="block"
          variant="caption"
          fontWeight="bold"
          textTransform="uppercase"
          opacity={0.6}
          pl={3}
          mt={2}
          mb={1}
          ml={1}
        >
          {title}
        </SoftTypography>
      );
    } else if (type === "divider") {
      returnValue = <Divider key={id} />;
    }

    return returnValue;
  }
  );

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
      <Grow in>
        <List>
          {renderRoutes}
        </List>
      </Grow>

      <SoftBox pt={2} my={2} mx={2}>
      </SoftBox>
    </SidenavRoot>
  );
}
export default Sidenav;