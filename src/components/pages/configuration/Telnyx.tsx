'use client';
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import Card from "@mui/material/Card";
import TelnyxLogo from "@/examples/Icons/Telnyx";
const Telnyx = () => {
    return (
        <Card>
          <SoftBox p={3} component="form" role="form">
            <SoftBox
              display="flex"
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              flexDirection={{ xs: "column", sm: "row" }}
            >
              <SoftBox display="flex" alignItems="center">
                  <TelnyxLogo size={"50px"}/>
                  <SoftBox ml={2} lineHeight={0}>
                      <SoftTypography variant="h5" fontWeight="bold">
                          Telnyx
                    </SoftTypography>
                      <SoftTypography variant="button" color="text" fontWeight="regular">
                          API
                    </SoftTypography>
                  </SoftBox>
              </SoftBox>
            </SoftBox>
          </SoftBox>
        </Card>  
    );
}
export default Telnyx;