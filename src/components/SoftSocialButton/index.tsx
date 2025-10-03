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

import { forwardRef } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// Custom styles for SoftSocialButton
import SoftSocialButtonRoot from "@/components/SoftSocialButton/SoftSocialButtonRoot";
interface ISoftSocialButtonProps {
  color?: "facebook" | "twitter" | "instagram" | "linkedin" | "pinterest" | "youtube" | "github" | "vimeo" | "slack" | "dribbble" | "reddit" | "tumblr" | "whatsapp";
  size?: "small" | "medium" | "large";
  iconOnly?: boolean;
  circular?: boolean;
  children: React.ReactNode;
  [x: string]: any;
}
const SoftSocialButton = ({ color = "facebook", size = "medium", iconOnly = false, circular = false, ref, children, ...rest }: ISoftSocialButtonProps) => (
  <SoftSocialButtonRoot
    {...rest}
    ref={ref}
    variant="contained"
    color="primary"
    size={size}
    ownerState={{ color, size, iconOnly, circular }}
  >
    {children}
  </SoftSocialButtonRoot>
);

export default SoftSocialButton;
