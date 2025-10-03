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

// react-router components
import Link from "next/link";


// @mui material components
import Card from "@mui/material/Card";
import MuiLink from "@mui/material/Link";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";

interface SimpleBlogCardProps {
  image: string;
  title: string;
  description: string;
  action: {
    type: "external" | "internal";
    route: string;
    color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark" | "light";
    label: string;
  };

}
function SimpleBlogCard({ image, title, description, action }: SimpleBlogCardProps) {
  return (
    <Card>
      <SoftBox mt={2} mx={2}>
        <SoftBox component="img" src={image} alt={title} width="100%" borderRadius="lg" />
      </SoftBox>
      <SoftBox pt={2} pb={3} px={3}>
        <SoftTypography display="inline" variant="h3" textTransform="capitalize" fontWeight="bold">
          {title}
        </SoftTypography>
        <SoftBox mt={2} mb={3}>
          <SoftTypography variant="body2" component="p" color="text">
            {description}
          </SoftTypography>
        </SoftBox>
        {action.type === "external" ? (
          <MuiLink href={action.route} target="_blank" rel="noreferrer">
            <SoftButton color={action.color ? action.color : "dark"}>{action.label}</SoftButton>
          </MuiLink>
        ) : (
          <Link href={action.route}>
            <SoftButton color={action.color ? action.color : "dark"}>{action.label}</SoftButton>
          </Link>
        )}
      </SoftBox>
    </Card>
  );
}


export default SimpleBlogCard;
