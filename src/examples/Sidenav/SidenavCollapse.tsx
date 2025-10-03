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
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
//icon
import Icon from "@mui/material/Icon";
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Theme } from '@mui/material/styles';
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";

// Custom styles for the SidenavCollapse
import {
  collapseItem,
  collapseIconBox,
  collapseIcon,
  collapseText,
  collapseArrow,
} from "@/examples/Sidenav/styles/sidenavCollapse";

// Soft UI Dashboard PRO React context
//import { useSoftUIController } from "context";
import useSoftUIStore from "@/store/softUIStore";
interface ISidenavCollapseProps {
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
  icon: string | null | undefined;
  name: string;
  children?: React.ReactNode;
  active?: boolean;
  noCollapse?: boolean;
  open?: boolean;
  [key: string]: any;
}
function SidenavCollapse({ color = "info", icon, name, children, active = false, noCollapse = false, open = false, ...rest }: ISidenavCollapseProps) {
  const { miniSidenav, transparentSidenav, sidenavColor, darkMode } = useSoftUIStore();

  return (
    <>
      <ListItem component="li">
        <SoftBox {...rest} sx={(theme: Theme) => collapseItem(theme, { active, transparentSidenav, darkMode })}>
          <ListItemIcon
            sx={(theme) => collapseIconBox(theme, { active, transparentSidenav, sidenavColor, darkMode })}
          >
            { icon && <Icon className="material-icons" sx={(theme) => collapseIcon(theme, { active, darkMode })}>{icon}</Icon> }
          </ListItemIcon>

          <ListItemText
            primary={name}
            sx={(theme) => collapseText(theme, { miniSidenav, transparentSidenav, active })}
          />

          <ExpandLessIcon
            sx={(theme) =>
              collapseArrow(theme, { noCollapse, transparentSidenav, miniSidenav, open, darkMode })
            }
          />
        </SoftBox>
      </ListItem>
      {children && (
        <Collapse in={open} unmountOnExit>
          {children}
        </Collapse>
      )}
    </>
  );
}
export default SidenavCollapse;
