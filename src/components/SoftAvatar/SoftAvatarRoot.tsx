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

// @mui material components
import Avatar from "@mui/material/Avatar";
import { styled } from "@mui/material/styles";
interface ISoftAvatarRootProps {
  ownerState:{
    bgColor:  "transparent" | "primary"| "secondary"| "info"| "success"| "warning"| "error"| "light"| "dark";  
    size: "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
    color?: "transparent" | "primary"| "secondary"| "info"| "success"| "warning"| "error"| "light"| "dark"
    shadow: "none"| "xs"| "sm"| "md"| "lg"| "xl"| "xxl"| "inset";
    gradient?: boolean;
  }
}
export default styled(Avatar)<ISoftAvatarRootProps>(({ theme, ownerState }) => {
  const { palette, functions, typography, boxShadows } = theme;
  const { shadow, bgColor, size, gradient, color } = ownerState;

  const { gradients, transparent } = palette;
  const { pxToRem, linearGradient } = functions;
  const { size: fontSize, fontWeightBold } = typography;

  // backgroundImage value
  let backgroundValue: any;
  if(gradient)
    backgroundValue  = bgColor === "transparent"  ? transparent.main  : linearGradient(gradients[bgColor].main, gradients[bgColor].state);
  else 
    backgroundValue=palette[bgColor].main;

  let colorValue = color != undefined? palette[color].main : palette.white.main;
  // size value
  let sizeValue;

  switch (size) {
    case "xs":
      sizeValue = {
        width: pxToRem(24),
        height: pxToRem(24),
        fontSize: fontSize.xs,
      };
      break;
    case "sm":
      sizeValue = {
        width: pxToRem(36),
        height: pxToRem(36),
        fontSize: fontSize.sm,
      };
      break;
    case "lg":
      sizeValue = {
        width: pxToRem(58),
        height: pxToRem(58),
        fontSize: fontSize.sm,
      };
      break;
    case "xl":
      sizeValue = {
        width: pxToRem(74),
        height: pxToRem(74),
        fontSize: fontSize.md,
      };
      break;
    case "xxl":
      sizeValue = {
        width: pxToRem(110),
        height: pxToRem(110),
        fontSize: fontSize.md,
      };
      break;
    default: {
      sizeValue = {
        width: pxToRem(48),
        height: pxToRem(48),
        fontSize: fontSize.md,
      };
    }
  }

  return {
    background: backgroundValue,
    fontWeight: fontWeightBold,
    color: colorValue,
    boxShadow:shadow=="none"? "none" : boxShadows[shadow],
    ...sizeValue,
  };
});
