/**
  The gradientChartLine() function helps you to create a gradient color for the chart line
 */

// Soft UI Dashboard PRO React helper functions
import rgba from "@/assets/theme/functions/rgba";

function gradientChartLine(chart: CanvasRenderingContext2D | null, color: string | number, opacity : number = 0.2) {
  //if (!chart) return null;
  //const ctx = chart.getContext("2d");
  //if (!ctx) return null;
  if (!chart) return rgba(color, opacity).toString();
  const gradientStroke = chart.createLinearGradient(0, 230, 0, 50);
  const primaryColor = rgba(color, opacity).toString();

  gradientStroke.addColorStop(1, primaryColor);
  gradientStroke.addColorStop(0.2, "rgba(72, 72, 176, 0.0)");
  gradientStroke.addColorStop(0, "rgba(203, 12, 159, 0)");

  return gradientStroke;
}

export default gradientChartLine;
