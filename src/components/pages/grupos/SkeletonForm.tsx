import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";

const SkeletonForm = () => {
    return (
        <SoftBox pt={3} pb={3}>           
            <SoftBox mb={3}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>                       
                            <Skeleton variant="text" width={150} height={30} animation="wave" />
                            <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                    <CardContent>
                        <Grid container spacing={2}>
                            <Grid  xs={12} md={4} p={1}>
                                <Skeleton variant="text" width={'100%'} height={20} animation="wave" />
                                <Skeleton variant="text" width={'100%'} height={70} animation="wave" />
                            </Grid>
                            <Grid md={8} p={1}>
                                <Skeleton variant="text" width={'100%'} height={20} animation="wave" />
                                <Skeleton variant="text" width={'100%'} height={70} animation="wave" />
                            </Grid>
                            <Grid md={12} p={1}>
                                <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                    <Skeleton variant="text" width={180} height={70} animation="wave" />
                                    <Skeleton variant="text" width={180} height={70} animation="wave" />
                                </SoftBox>  
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </SoftBox>
        </SoftBox>
    );
}
export default SkeletonForm;