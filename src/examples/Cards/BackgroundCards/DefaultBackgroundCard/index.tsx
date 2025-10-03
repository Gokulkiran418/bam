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

// react-router-dom components
import Link from "next/link";



// @mui material components
import Card from "@mui/material/Card";
import MuiLink from "@mui/material/Link";

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftBadge from "@/components/SoftBadge";
interface DefaultBackgroundCardProps {
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
  image: string;
  title: string;
  description: React.ReactNode;
  badge?: string;
  action: {
    type: "external" | "internal";
    route: string;
  };

}
function DefaultBackgroundCard({ color="dark", image, title, description, badge="", action }: DefaultBackgroundCardProps) {
  const template = (
    <Card
      sx={({
        functions: { rgba, linearGradient },
        palette: { gradients },
        borders: { borderRadius },
      }) => ({
        backgroundImage: gradients[color]
          ? `${linearGradient(
              rgba(gradients[color].main, 0.8),
              rgba(gradients[color].state, 0.8)
            )}, url(${image})`
          : `${linearGradient(
              rgba(gradients.dark.main, 0.8),
              rgba(gradients.dark.state, 0.8)
            )}, url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: borderRadius.lg,
      })}
    >
      <SoftBox textAlign="center" py={20} px={3} lineHeight={1}>
        <SoftTypography variant="h2" fontWeight="bold" color="white" gutterBottom>
          {title}
        </SoftTypography>
        <SoftBox mb={3}>
          <SoftTypography variant="body2" color="white">
            {description}
          </SoftTypography>
        </SoftBox>
        {badge && <SoftBadge variant="contained" color="light" badgeContent={badge} container />}
      </SoftBox>
    </Card>
  );

  return action.type === "external" ? (
    <MuiLink href={action.route} target="_blank" rel="noreferrer">
      {template}
    </MuiLink>
  ) : (
    <Link href={action.route}>{template}</Link>
  );
}



export default DefaultBackgroundCard;
