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

// @mui material components
import Card from "@mui/material/Card";
//mui icons
import AddIcon from '@mui/icons-material/Add';
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import { Theme } from "@mui/material/styles";
interface PlaceholderCardProps {
  icon?: React.ReactNode;
  title: {
    variant: string;
    text: string;
  };
  hasBorder?: boolean;
  outlined?: boolean;

}
const PlaceholderCard=({ icon=<AddIcon  fontSize="medium" sx={{ fontWeight: "bold" }}/>, title, hasBorder=false, outlined=false }: PlaceholderCardProps) =>{
  return (
    <Card
      raised
      sx={
        ({ borders: { borderWidth, borderColor } }: Theme ) => ({
          height: "100%",
          backgroundColor: outlined && "transparent",
          boxShadow: outlined && "none",
          border: hasBorder || outlined ? `${borderWidth[1]} solid ${borderColor}` : "none",
        }) as any
      }
    >
      <SoftBox
        display="flex"
        flexDirection="column"
        justifyContent="center"
        textAlign="center"
        height="100%"
        p={3}
      >
        <SoftBox color="secondary" mb={0.5}>
            {icon}
        </SoftBox>
        <SoftTypography variant={title.variant} color="secondary">
          {title.text}
        </SoftTypography>
      </SoftBox>
    </Card>
  );
}
export default PlaceholderCard;
