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
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";


interface ISoftBoxRootProps {
  ownerState:{
    variant: "contained" | "gradient";
    bgColor:"transparent" |"white" |"black" |"primary" |"secondary" |"info" |"success" |"warning" |"error" |"light" |"dark" |"text" | "grey-100" |"grey-200" |"grey-300" |"grey-400" |"grey-500" |"grey-600" |"grey-700" |"grey-800" |"grey-900";
    color: "transparent" |"white" |"black" |"primary" |"secondary" |"info" |"success" |"warning" |"error" |"light" |"dark"| "text" | "grey-100" |"grey-200" |"grey-300" |"grey-400" |"grey-500" |"grey-600" |"grey-700" |"grey-800" |"grey-900";
    opacity: number;
    borderRadius: "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "section" | "none"| "50%";
    shadow: "xs"| "sm"| "md"| "lg"| "xl"| "xxl"| "inset"|"none";
  }
}
const SoftBoxRoot = styled(Box)<ISoftBoxRootProps>(({theme, ownerState}) => {
  
  const { palette, functions, borders, boxShadows } = theme;
  const { variant, bgColor, color, opacity, borderRadius, shadow } = ownerState;

  const { gradients, grey, white } = palette;
  const { linearGradient } = functions;
  const { borderRadius: radius } = borders;

  const greyColors = {
    "grey-100": grey[100],
    "grey-200": grey[200],
    "grey-300": grey[300],
    "grey-400": grey[400],
    "grey-500": grey[500],
    "grey-600": grey[600],
    "grey-700": grey[700],
    "grey-800": grey[800],
    "grey-900": grey[900],
  };

  const validGradients = [
    "primary",
    "secondary",
    "info",
    "success",
    "warning",
    "error",
    "dark",
    "light",
  ];
  const validColors : ("transparent" |"white" |"black" |"primary" |"secondary" |"info" |"success" |"warning" |"error" |"light" |"dark" |"text" |"grey-100" |"grey-200" |"grey-300" |"grey-400" |"grey-500" |"grey-600" |"grey-700" |"grey-800" |"grey-900")[] = [
    "transparent",
    "white",
    "black",
    "primary",
    "secondary",
    "info",
    "success",
    "warning",
    "error",
    "light",
    "dark",
    "text",
    "grey-100",
    "grey-200",
    "grey-300",
    "grey-400",
    "grey-500",
    "grey-600",
    "grey-700",
    "grey-800",
    "grey-900",
  ];
  const validBorderRadius = ["xs", "sm", "md", "lg", "xl", "xxl", "section", "50%"];
  const validBoxShadows = ["xs", "sm", "md", "lg", "xl", "xxl", "inset"];
  const validGreyColors: ("grey-100"|"grey-200"|"grey-300"|"grey-400"|"grey-500"|"grey-600"|"grey-700"|"grey-800"|"grey-900" )[]= ["grey-100", "grey-200", "grey-300", "grey-400", "grey-500", "grey-600", "grey-700", "grey-800", "grey-900"]
  const validPaletteColors:("transparent"| "white" | "black" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark")[] = ["transparent", "white", "black", "primary", "secondary", "info", "success", "warning", "error", "light", "dark",];
  // background value
  let backgroundValue: string = bgColor;

  const isValidColor : undefined | "transparent" |"white" |"black" |"primary" |"secondary" |"info" |"success" |"warning" |"error" |"light" |"dark" |"text" |"grey-100" |"grey-200" |"grey-300" |"grey-400" |"grey-500" |"grey-600" |"grey-700" |"grey-800" |"grey-900" = validColors.find((el) => el === bgColor);
  if (variant === "gradient") {
    backgroundValue = validGradients.find((el) => el === bgColor)
      ? linearGradient(gradients[bgColor as keyof typeof gradients].main, gradients[bgColor as keyof typeof gradients].state)
      : white.main;
  } 
  else if (isValidColor) {
    if (isValidColor == "text") {
      backgroundValue = palette.text.primary;
    } else if (validGreyColors.find((x) => x === isValidColor)!==undefined) {
      const currentColor : (undefined| "grey-100"|"grey-200"|"grey-300"|"grey-400"|"grey-500"|"grey-600"|"grey-700"|"grey-800"|"grey-900") = validGreyColors.find((x) => x === isValidColor); 
      if(currentColor)
        backgroundValue = greyColors[currentColor];
    } else if (validPaletteColors.find((el) => el === isValidColor)!==undefined) {
      const currentColor : ( undefined| "transparent"|"white"| "primary"|"secondary"| "info"| "success"|"warning"|"error"| "dark"| "light"|"black") = validPaletteColors.find((el) => el === isValidColor);
      if(currentColor!==undefined)
        backgroundValue = palette[currentColor].main;
    }
  } else {
    backgroundValue = bgColor;
  }

  // color value
  let colorValue: any = color;

  if (validColors.find((el) => el === color) !== undefined) {
    if (bgColor === "text") {
      colorValue = palette.text.primary;
    } else if (validGreyColors.find((el) => el === color) !== undefined) {
      const currentColor: undefined | "grey-100" | "grey-200" | "grey-300" | "grey-400" | "grey-500" | "grey-600" | "grey-700" | "grey-800" | "grey-900" = validGreyColors.find((el) => el === bgColor);
      if (currentColor) {
        colorValue = greyColors[currentColor];
      }
    } else if (validPaletteColors.find((el) => el === color) !== undefined) {
      const currentColor: undefined | "transparent" | "white" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark" | "light" | "black" = validPaletteColors.find((el) => el === color);      
      if (currentColor !== undefined) {
        colorValue = palette[currentColor].main;
      }
    }
  }

  // borderRadius value
  let borderRadiusValue: string | number = borderRadius;

  if (validBorderRadius.find((el) => el === borderRadius)) {
    borderRadiusValue = borderRadius == "none" ? "none" : radius[borderRadius];
  }

  // boxShadow value
  let boxShadowValue  = boxShadows.md;
  if(shadow === "none") {
    boxShadowValue="none"
  }
  else if (validBoxShadows.find((el) => el === shadow)) {
    boxShadowValue = boxShadows[shadow];
  }
  return {
    opacity,
    background: backgroundValue,
    color: colorValue,
    borderRadius: borderRadiusValue,
    boxShadow: boxShadowValue,
    variants:[]
  };
});

export default SoftBoxRoot;
