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

import React from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// Custom styles for the SoftBadge
import SoftBadgeRoot from "@/components/SoftBadge/SoftBadgeRoot";
interface ISoftBadgeProps {
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark",
  variant?: "gradient" | "contained",
  size?: "xs" | "sm" | "md" | "lg",
  circular?: boolean,
  indicator?: boolean,
  border?: boolean,
  children?: React.ReactNode,
  container?: boolean,
  [key: string]: any
}

const SoftBadge = ({ color = "info", variant = "gradient", size = "sm", circular = false, indicator = false, border = false, container = false, children, ref, ...rest }: ISoftBadgeProps) => (
  <SoftBadgeRoot
    {...rest}
    ref={ref}
    ownerState={{ color, variant, size, circular, indicator, border, container, children }}
    color="default"
  >
    {children}
  </SoftBadgeRoot>
)
export default SoftBadge;
