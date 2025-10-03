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


// Custom styles for SoftAvatar
import SoftAvatarRoot from "@/components/SoftAvatar/SoftAvatarRoot";
interface ISoftAvatarProps {
  bgColor?: "transparent" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
  shadow?: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "inset";
  color?: "transparent" | "primary"| "secondary"| "info"| "success"| "warning"| "error"| "light"| "dark"
  [key: string]: any;
}

const SoftAvatar = ({ bgColor = "transparent", size = "md", shadow = "none", color, ref, ...rest }: ISoftAvatarProps) => (
  <SoftAvatarRoot ownerState={{ shadow, bgColor, size, color }} ref={ref} {...rest} />
);

export default SoftAvatar;
