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

import { useRef, useEffect, useState, useMemo } from "react";


// react-chartjs-2 components


// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// Soft UI Dashboard PRO React helper functions
import gradientChartLine from "@/assets/theme/functions/gradientChartLine";

// Chart configurations
import configs from "@/layouts/pages/widgets/components/Chart/configs";

// Soft UI Dashboard PRO React base styles
import colors from "@/assets/theme/base/colors";
interface ChartProps {
  title: string;
  count: string | React.ReactNode;
  percentage: {
    color: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
    label: string | React.ReactNode;
  };
  chart: {
    labels: string[];
    datasets: {
      label: string;
      color:  "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
      data: number[];
    }[];
  };

}
function Chart({ title, count, percentage, chart }: ChartProps) {
  const chartRef = useRef<HTMLCanvasElement|null>(null);
  const [chartData, setChartData] = useState({
    data: {},
    options: {},
  });
  const { data, options } = chartData;

  useEffect(() => {
    const chartDatasets = chart.datasets.map((dataset) => ({
      ...dataset,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
      borderColor: colors[dataset.color].main,
      fill: true,
      maxBarThickness: 6,
      backgroundColor: gradientChartLine(
        chartRef!.current!.getContext("2d")!,
        colors[dataset.color].main,
        0.075
      ),
    }));

    setChartData(configs(chart.labels, chartDatasets));
  }, [chart]);

  return (
    <Card>
      <SoftBox p={2} lineHeight={1}>
        <SoftTypography
          variant="button"
          textTransform="capitalize"
          fontWeight="medium"
          color="text"
        >
          {title}
        </SoftTypography>
        <SoftTypography variant="h5" fontWeight="bold" color="dark">
          {count}&nbsp;
          <SoftTypography variant="button" fontWeight="bold" color={percentage.color}>
            {percentage.label}
          </SoftTypography>
        </SoftTypography>
      </SoftBox>
      {useMemo(
        () => (
          <SoftBox ref={chartRef} sx={{ height: "6.25rem" }}>

          </SoftBox>
        ),
        [chartData]
      )}
    </Card>
  );
}

export default Chart;
