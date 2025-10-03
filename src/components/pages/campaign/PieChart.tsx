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
import { Chart, registerables } from 'chart.js';


// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// PieChart configurations
import configs from "@/examples/Charts/PieChart/configs";
import SoftProgress from "@/components/SoftProgress";
import Typography from "@/assets/theme/base/typography";
Chart.register(...registerables);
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
const PieChart=({ title, description, height, chart }: PieChartProps) => {
    const { data, options } = configs(chart.labels || [], chart.datasets || {});
    const sum = chart.datasets.data.reduce((partialSum, a) => partialSum + a, 0);
    const { size } = Typography;
    console.log('chart.datasets.data');
    console.log(data);
    const renderItems = () => data.labels.map((label, index) => {
        let percentage = (chart.datasets.data[index] * 100) / sum;
        const color = chart.datasets.backgroundColors!=undefined? chart.datasets.backgroundColors[index]:"info";
        console.log('color');
        console.log(color);
        return (
            <div className="row mb-2 mt-4" key={label}>
                <div className="col-12">
                    <div className="row">
                        <div className={`col-2 text-center align-middle`} >
                            <div style={{ width: '25px', height: '25px', display: 'inline-block', verticalAlign: 'middle', fontSize:'15px' }}>
                                {chart.datasets.data[index]}
                            </div>
                        </div>
                        <SoftTypography
                            variant="caption"
                            textTransform="capitalize"
                            fontWeight="medium"
                            color="text"
                            className="col-10"
                        >
                            {label}
                        </SoftTypography>
                    </div>
                    <div className="row">
                        <SoftTypography variant="h4" fontWeight="bold" color={color}>
                            {percentage.toFixed(2)}%
                    </SoftTypography>
                        <SoftBox width="75%" mt={0.5}>
                            <SoftProgress value={percentage} color={color} />
                        </SoftBox>
                    </div>
                </div>
            </div>
        )
    });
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
          {
            useMemo( () => (
                <SoftBox height={height}>

                </SoftBox>
            ), [chart, height])
            }
        {renderItems()}
        </SoftBox>
    );
    return title || description ? <Card>{renderChart}</Card> : renderChart;
}

export default PieChart;