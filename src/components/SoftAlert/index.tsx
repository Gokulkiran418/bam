/**
=========================================================
* Soft UI Dashboard React - v4.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import { MouseEventHandler, useState } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Fade from "@mui/material/Fade";

// Soft UI Dashboard React components
import SoftBox from "@/components/SoftBox";

// Custom styles for the SoftAlert
import SoftAlertRoot from "@/components/SoftAlert/SoftAlertRoot";
import SoftAlertCloseIcon from "@/components/SoftAlert/SoftAlertCloseIcon";
interface ISoftAlertProps {
  color: "primary"|
  "secondary"|
  "info"|
  "success"|
  "warning"|
  "error"|
  "light"|
  "dark";
  dismissible: boolean;
  children: React.ReactNode;
}
function SoftAlert({ color, dismissible, children, ...rest }: ISoftAlertProps) {
  const [alertStatus, setAlertStatus] = useState("mount");

  const handleAlertStatus : MouseEventHandler<HTMLSpanElement> = (e: any) => {setAlertStatus("fadeOut")};

  // The base template for the alert
  const alertTemplate = (mount = true) => (
    <Fade in={mount} timeout={300}>
      <SoftAlertRoot ownerState={{ color }} {...rest}>
        <SoftBox display="flex" alignItems="center" color="white">
          {children}
        </SoftBox>
        {dismissible ? (
          <SoftAlertCloseIcon onClick={mount ? handleAlertStatus : undefined}>
            &times;
          </SoftAlertCloseIcon>
        ) : null}
      </SoftAlertRoot>
    </Fade>
  );

  switch (true) {
    case alertStatus === "mount":
      return alertTemplate();
    case alertStatus === "fadeOut":
      setTimeout(() => setAlertStatus("unmount"), 400);
      return alertTemplate(false);
    default:
      alertTemplate();
      break;
  }

  return null;
}

// Setting default values for the props of SoftAlert
SoftAlert.defaultProps = {
  color: "info",
  dismissible: false,
};


export default SoftAlert;
