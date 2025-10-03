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

import { useMemo } from "react";


// react-chartjs-2 components
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';


// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// PieChart configurations
import configs from "@/examples/Charts/PieChart/configs";
interface PieChartProps {
  title?: string;
  description?: string;
  height?: string | number;
  chart: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColors?:  ("primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark")[] ;
    };
  };

}
function PieChart({ title, description, height, chart }: PieChartProps) {
  ChartJS.register(ArcElement, Tooltip, Legend);
  const { data, options } = configs(chart.labels || [], chart.datasets || {});

  const renderChart = (
    <SoftBox p={2}>
      {title || description ? (
        <SoftBox px={description ? 1 : 0} pt={description ? 1 : 0}>
          {title && (
            <SoftBox mb={1}>
              <SoftTypography variant="h6">{title}</SoftTypography>
            </SoftBox>
          )}
          <SoftBox mb={2}>
            <SoftTypography component="div" variant="button" fontWeight="regular" color="text">
              {description}
            </SoftTypography>
          </SoftBox>
        </SoftBox>
      ) : null}
      {useMemo(
        () => (
          <SoftBox height={height}>

          </SoftBox>
        ),
        [chart, height]
      )}
    </SoftBox>
  );

  return title || description ? <Card>{renderChart}</Card> : renderChart;
}

export default PieChart;
