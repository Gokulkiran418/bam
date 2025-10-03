// Soft UI Dashboard PRO React Button Styles
import root from "@/assets/theme/components/button/root";
import contained from "@/assets/theme/components/button/contained";
import outlined from "@/assets/theme/components/button/outlined";
import buttonText from "@/assets/theme/components/button/text";

import { ComponentsProps } from "@mui/material/styles/props";
import { ComponentsOverrides, ComponentsVariants, Theme } from "@mui/material/styles";

const button : {
  defaultProps?: ComponentsProps['MuiButton'];
  styleOverrides?: ComponentsOverrides<Theme>['MuiButton'];
  variants?: ComponentsVariants<Theme>['MuiButton'];
} = {
  defaultProps: {
    disableRipple: true,
  },
  styleOverrides: {
    root: { ...root as any },
    contained: { ...contained.base },
    containedSizeSmall: { ...contained.small },
    containedSizeLarge: { ...contained.large },
    containedPrimary: { ...contained.primary },
    containedSecondary: { ...contained.secondary },
    outlined: { ...outlined.base },
    outlinedSizeSmall: { ...outlined.small },
    outlinedSizeLarge: { ...outlined.large },
    outlinedPrimary: { ...outlined.primary },
    outlinedSecondary: { ...outlined.secondary },
    text: { ...buttonText.base },
    textSizeSmall: { ...buttonText.small },
    textSizeLarge: { ...buttonText.large },
    textPrimary: { ...buttonText.primary },
    textSecondary: { ...buttonText.secondary },
  },
};

export default button;