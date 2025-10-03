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


// prop-types is a library for typechecking of props

// Soft UI Dashboard PRO React components
import SoftTypography from "@/components/SoftTypography";

// Custom styles for SoftProgress
import SoftProgressRoot from "@/components/SoftProgress/SoftProgressRoot";
interface ISoftProgressProps {
  variant?: "contained" | "gradient";
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  value?: number;
  label?: boolean;
  [key: string]: any;
}
const SoftProgress = ({ variant = "contained", color = "info", value = 0, label = false, ref, ...rest }: ISoftProgressProps) => (
  <>
    {label && (
      <SoftTypography variant="button" fontWeight="medium" color="text">
        {value}%
      </SoftTypography>
    )}
    <SoftProgressRoot
      {...rest}
      ref={ref}
      variant="determinate"
      value={value}
      ownerState={{ color, value, variant }}
    />
  </>
);

export default SoftProgress;
