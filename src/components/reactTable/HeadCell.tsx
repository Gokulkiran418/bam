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

import { Theme } from '@mui/material/styles';
// @mui material components
import Icon from "@mui/material/Icon";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";

// Soft UI Dashboard PRO React base styles
import colors from "@/assets/theme/base/colors";
import borders from "@/assets/theme/base/borders";
//
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import useSoftUIStore from '@/store/softUIStore';
interface IHeadCellProps {
  width?: string | number;
  children: React.ReactNode;
  sorted?: false | "none" | "asc" | "desc";
  align?: "left" | "right" | "center";
  [key: string]: any;
}

const HeadCell=({ width="auto", children, sorted="none", align="left", ...rest }: IHeadCellProps) =>{
  const { light, grey } = colors;
  const { borderWidth } = borders;
  const { darkMode } = useSoftUIStore();
  return (
    <SoftBox
      component="th"
      width={width}
      borderBottom={`${borderWidth[1]} solid ${darkMode? grey[500] : light.main}`}
      py={1.5}
      px={3}
    >
      <SoftBox
        {...rest}
        position="relative"
        textAlign={align}
        color="secondary"
        opacity={0.7}
        sx={({ typography: { size, fontWeightBold } }: Theme) => ({
          fontSize: size.xxs,
          fontWeight: fontWeightBold,
          textTransform: "uppercase",
          cursor: sorted && "pointer",
          userSelect: sorted && "none",
        })}
      >
        {children}
        {
          sorted && (
            <SoftBox
              position="absolute"
              top={0}
              right={align !== "right" ? "16px" : 0}
              left={align === "right" ? "-5px" : "unset"}
              sx={({ typography: { size } }: Theme) => ({
                fontSize: size.lg,
              })}
            >
              <SoftBox
                position="absolute"
                top={-6}
                color={sorted === "asc" ? "text" : "secondary"}
                opacity={sorted === "asc" ? 1 : 0.5}
              >
                <ArrowDropUpIcon/> 
              </SoftBox>
              <SoftBox
                position="absolute"
                top={0}
                color={sorted === "desc" ? "text" : "secondary"}
                opacity={sorted === "desc" ? 1 : 0.5}
              >
                <ArrowDropDownIcon/>
              </SoftBox>
            </SoftBox>
          )
        }
      </SoftBox>
    </SoftBox>
  );
}
export default HeadCell;
