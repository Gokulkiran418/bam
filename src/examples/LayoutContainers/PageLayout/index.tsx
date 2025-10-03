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

import { useEffect } from "react";

// react-router-dom components
import { usePathname } from 'next/navigation'

// prop-types is a library for typechecking of props.
import PropTypes from "prop-types";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";

// Soft UI Dashboard PRO React context
import useSoftUIStore from "@/store/softUIStore";

function PageLayout({ background="light", children }: { background?: "white" | "light"; children: React.ReactNode }) {
  const { setLayout } = useSoftUIStore();
  const pathname  = usePathname();

  useEffect(() => {
    setLayout("page");
  }, [pathname, setLayout]);

  return (
    <SoftBox
      width="100vw"
      height="100%"
      minHeight="100vh"
      bgColor={background}
      sx={{ overflowX: "hidden" }}
    >
      {children}
    </SoftBox>
  );
}
export default PageLayout;
