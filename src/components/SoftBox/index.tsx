'use client'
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

// Custom styles for SoftBox
import SoftBoxRoot from "@/components/SoftBox/SoftBoxRoot";
interface ISoftBoxProps {
  variant?: "contained" | "gradient";
  bgColor?: "transparent" | "white" | "black" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark" | "text" | "grey-100" | "grey-200" | "grey-300" | "grey-400" | "grey-500" | "grey-600" | "grey-700" | "grey-800" | "grey-900";
  color?: "transparent" | "white" | "black" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark" | "text" | "grey-100" | "grey-200" | "grey-300" | "grey-400" | "grey-500" | "grey-600" | "grey-700" | "grey-800" | "grey-900";
  opacity?: number,
  borderRadius?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "section" | "none" | "50%";
  shadow?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "inset" | "none";
  [x: string]: any;
}
const SoftBox = ({ variant = "contained", bgColor = "transparent", color = "dark", opacity = 1, borderRadius = "none", shadow = "none", ref, ...rest }: ISoftBoxProps) => (
  <SoftBoxRoot
    {...rest}
    ownerState={{ variant, bgColor, color, opacity, borderRadius, shadow }}
    ref={ref}
  />
);

export default SoftBox;
