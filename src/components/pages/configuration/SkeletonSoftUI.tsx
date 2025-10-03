'use client';
import SoftBox from "@/components/SoftBox";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Skeleton from '@mui/material/Skeleton';
const SoftUI = () => {
    return (
        <Card>
            <SoftBox p={3} component="form" role="form">
                <SoftBox
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    flexDirection={{ xs: "column", sm: "row" }}
                >
                    <SoftBox display="flex" alignItems="center" mb={2}>
                        <Skeleton variant="circular" width={50} height={50} animation="wave" />
                        <SoftBox ml={2} lineHeight={0}>
                            <Skeleton variant="text" width={100} height={30} animation="wave" />
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                        </SoftBox>
                    </SoftBox>
                </SoftBox>
                <Grid container>
                    <Grid md={3} p={1}>
                        <SoftBox>
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                            <SoftBox mb={0.5}>
                                <Skeleton variant="text" width={200} height={20} animation="wave" />
                            </SoftBox>
                        </SoftBox>
                    </Grid>
                    <Grid md={3} p={1}>
                        <SoftBox lineHeight={1}>
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                            <Skeleton variant="text" width={200} height={20} animation="wave" />
                            <SoftBox
                              sx={{
                                display: "flex",
                                mt: 2,
                              }}
                            >
                              <Skeleton variant="text" width={'100%'} height={60} animation="wave" />
                            </SoftBox>
                        </SoftBox>
                    </Grid>
                    <Grid md={3} p={1}>
                        <SoftBox display="flex" flexDirection="column" alignItems={'center'}>
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                        </SoftBox>
                    </Grid>
                    <Grid md={3} p={1}>
                        <SoftBox display="flex" flexDirection="column" alignItems={'center'}>
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                            <Skeleton variant="text" width={100} height={20} animation="wave" />
                        </SoftBox>
                    </Grid>
                </Grid>
                <Grid container>
                    <Grid md={12}>
                        <SoftBox mt={3} width="100%" display="flex" justifyContent="end">
                        <Skeleton variant="rounded" width={150} height={26} animation="wave" />
                        </SoftBox>
                    </Grid>
                </Grid>
            </SoftBox>
        </Card>
    );
}
export default SoftUI;