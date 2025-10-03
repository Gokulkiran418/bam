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

import { Chart, registerables } from 'chart.js';
// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

import gradientChartLine from "@/assets/theme/functions/gradientChartLine";

// MiniGradientLineChart configurations
import configs from "@/examples/Charts/LineCharts/MiniGradientLineChart/configs";

// Soft UI Dashboard PRO React base styles
import colors from "@/assets/theme/base/colors";


Chart.register(...registerables);

interface MiniGradientLineChartProps {
  title?: string;
  description?: React.ReactNode;
  height?: string | number;
  chart: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      color: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
    }[];
    customTick?: string;
  };

}
const MiniGradientLineChart=({ title, description, height, chart }: MiniGradientLineChartProps) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const [chartData, setChartData] = useState<{
    data: {
      labels: string[];
      datasets: {
        label: string;
        data: number[];
        color: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
      }[];
    };
    options: any;
  }>({
    data:{
      labels: [], 
      datasets: []
    }, 
    options: {}
  });
  const { data, options } = chartData;

  useEffect(() => {
    const chartDatasets = chart.datasets ? chart.datasets.map((dataset) => {
      let context = null;
      if (chartRef.current && chartRef.current instanceof HTMLCanvasElement) {
        context = chartRef.current?.getContext("2d");
      }
      return {
          ...dataset,
          tension: 0.5,
          pointRadius: 0,
          borderWidth: 2,
          borderColor: colors[dataset.color].main,
          fill: true,
          maxBarThickness: 6,
          backgroundColor: gradientChartLine(
            context == undefined ? null: context,
            colors[dataset.color].main,
            0.02
          ),
        }
      })
      : [];

    setChartData(configs(chart.labels || [], chartDatasets, chart.customTick || " "));
  }, [chart]);

  const renderChart = (
    <>
      {title || description ? (
        <SoftBox pt={1} px={2}>
          {title && (
            <SoftTypography
              variant="button"
              color="text"
              fontWeight="medium"
              textTransform="capitalize"
            >
              {title}
            </SoftTypography>
          )}
          {description}
        </SoftBox>
      ) : null}
      {useMemo(
        () => (
          <SoftBox ref={chartRef} sx={{ height }}>
          </SoftBox>
        ),
        [chartData, height]
      )}
    </>
  );

  return title || description ? <Card>{renderChart}</Card> : renderChart;
}




export default MiniGradientLineChart;
