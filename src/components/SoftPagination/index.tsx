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

import { useEffect, useMemo } from "react";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";

// Custom styles for SoftPagination
import SoftPaginationItemRoot from "@/components/SoftPagination/SoftPaginationItemRoot";


interface ISoftPaginationProps {
  item?: boolean;
  variant?: "gradient" | "contained";
  color?: "white" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  size?: "small" | "medium" | "large";
  active?: boolean;
  children?: React.ReactNode;
  [x: string]: any;
}
const SoftPagination = ({ item=false, variant="gradient", color="info", size="medium", active=false, children, ...rest }: ISoftPaginationProps) => {
    
    const paginationSize = size;
    return (
      <>
        
          <SoftPaginationItemRoot
            {...rest}
            ownerState={{ variant, active, paginationSize }}
          >
          </SoftPaginationItemRoot>
      </>
    );
};
export default SoftPagination;
