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

// prop-types is a library for typechecking of props.
import PropTypes from "prop-types";

// @mui material components
import Collapse from "@mui/material/Collapse";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Icon from "@mui/material/Icon";
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Theme } from '@mui/material/styles';
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";

// Custom styles for the SidenavItem
import { item, itemContent, itemArrow } from "@/examples/Sidenav/styles/sidenavItem";

// Soft UI Dashboard PRO React contexts
import useSoftUIStore from "@/store/softUIStore";
interface ISidenavItemProps {
  name: string;
  active?: boolean;
  nested?: boolean;
  children?: React.ReactNode;
  open?: boolean;
  [key: string]: any;

}

function SidenavItem({ name, active=false, nested=false, children, open=false, ...rest }: ISidenavItemProps) {  
  const { miniSidenav, darkMode } = useSoftUIStore();

  return (
    <>
      <ListItem {...rest} component="li" sx={item}>
        <SoftBox sx={(theme: Theme) => itemContent(theme, { active, miniSidenav, name, nested, darkMode })}>
          <ListItemText primary={name} />
          {children && (
            <ExpandLessIcon sx={(theme) => itemArrow(theme, { open, miniSidenav })}/>
          )}
        </SoftBox>
      </ListItem>
      {children && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          {children}
        </Collapse>
      )}
    </>
  );
}
export default SidenavItem;
