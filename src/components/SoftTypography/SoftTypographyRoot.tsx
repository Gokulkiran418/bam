/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.0
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import useSoftUIStore from "@/store/softUIStore";
import Typography from "@mui/material/Typography";
import { styled, Theme } from "@mui/material/styles";

interface IOwnerState{
    ownerState:{
        color: "inherit" | "text" | "white" | "primary" | "secondary" | "info" |  "success" | "warning" | "error" | "light" | "dark"|"whatsapp";
        fontWeight:boolean| "light"| "regular"| "medium"|"bold";
        textTransform: "none"| "capitalize"| "uppercase"| "lowercase";
        verticalAlign: "unset"| "baseline"| "sub"| "super"| "text-top"| "text-bottom"| "middle"| "top"| "bottom";
        textGradient: boolean;
        opacity: number;
    }
}
const SoftTypographyRoot= styled(Typography)<IOwnerState>(({theme, ownerState }) => {
  const { darkMode } = useSoftUIStore();
  const { palette, typography, functions } = theme;
  const { color, textTransform, verticalAlign, fontWeight, opacity, textGradient } = ownerState;

  const { gradients, transparent, socialMediaColors, grey } = palette;
  const { fontWeightLight, fontWeightRegular, fontWeightMedium, fontWeightBold } = typography;
  const { linearGradient } = functions;

  // fontWeight styles
  const fontWeights = {
    light: fontWeightLight,
    regular: fontWeightRegular,
    medium: fontWeightMedium,
    bold: fontWeightBold,
  };

  // styles for the typography with textGradient={true}
  const gradientStyles = () => {
    let backgroundImage: string;
    if (color === "whatsapp") {
      backgroundImage = linearGradient(socialMediaColors.whatsapp.main, socialMediaColors.whatsapp.main);
    }
    else {
      backgroundImage = color !== "inherit" && color !== "text" && color !== "white" && gradients[color]
      ? linearGradient(gradients[color].main, gradients[color].state)
      : linearGradient(gradients.dark.main, gradients.dark.state);
    }
    return ({
      backgroundImage:backgroundImage,
      display: "inline-block",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: transparent.main,
      position: "relative",
      zIndex: 1,
    })
  }
  const colorStyles = () => {
    let colorValue="";
    if(color === "inherit"){
      colorValue="inherit" ;
    }
    else if(color === "whatsapp"){
      colorValue=socialMediaColors.whatsapp.main;
    }
    else {
      colorValue=color=="text"  ? (darkMode ? grey[500] : palette.text.primary ): darkMode ? color=="dark"? palette["light"].main:palette[color].main:palette[color].main;
    }
    return colorValue;
  }
  return {
    opacity,
    textTransform,
    verticalAlign,
    textDecoration: "none",
    color: colorStyles(),
    fontWeight: fontWeight==false || fontWeight ===true?  fontWeight:  fontWeights[fontWeight],
    ...(textGradient && gradientStyles()),
    variants:[]
  };
});
export default SoftTypographyRoot;