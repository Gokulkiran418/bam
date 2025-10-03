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
interface ThinBarChartDataProps {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    color: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
  };
}
const thinBarChartData: ThinBarChartDataProps = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: {
    label: "Watts",
    data: [150, 230, 380, 220, 420, 200, 70, 500],
    color:"info"
  },
};

export default thinBarChartData;
