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


// react-circular-slider-svg components


// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// Soft UI Dashboard PRO React base styles
import colors from "@/assets/theme/base/colors";

// Custom styles for TemperatureSlider
import circularSlider from "@/layouts/dashboards/smart-home/components/TemperatureSlider/styles";
import { Theme } from "@mui/material/styles";
interface TemperatureSliderProps {
  title: string;
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
  current: React.ReactNode;
  label: string;
  start: React.ReactNode;
  end: React.ReactNode;
  handle1:{
    value: number;
    onChange: (value: number) => void;
  };
  [key: string]: any;
}
const TemperatureSlider = ({ title, color="info", current, label, start, end, ...sliderProps }: TemperatureSliderProps) => {
  const { circleSliderColors } = colors;

  return (
    <Card sx={{ height: "99.5%" }}>
      <SoftBox p={2} position="relative" height="100%">
        <SoftBox mb={1}>
          <SoftTypography variant="h6" fontWeight="medium">
            {title}
          </SoftTypography>
        </SoftBox>
        <SoftBox height="100%" textAlign="center" sx={(theme: Theme) => circularSlider(theme, { color })}>

          <SoftBox mt={12}>
            <SoftTypography variant="h4" fontWeight="medium">
              {current}
            </SoftTypography>
          </SoftBox>
          <SoftBox
            display="flex"
            justifyContent="space-around"
            alignItems="baseline"
            width="12.5rem"
            mx="auto"
            mt={6}
          >
            <SoftTypography variant="caption" color="text">
              {start}
            </SoftTypography>
            <SoftTypography variant="body2" color="text" textTransform="capitalize">
              {label}
            </SoftTypography>
            <SoftTypography variant="caption" color="text">
              {end}
            </SoftTypography>
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}
export default TemperatureSlider;
