import SoftBox from "@/components/SoftBox";
import { Skeleton } from "@mui/material";
import Grid from "@mui/material/Grid";
interface SkeletonItemMessageProps {
    self: boolean;
}
const  SkeletonItemMessage = ({self=false}:SkeletonItemMessageProps)=>{
    return (
        <Grid container>
            <Grid md={5}>
                <SoftBox 
                    display="flex-wrap" 
                    flexDirection="column" 
                    alignItems="start" 
                    shadow="md" 
                    p={2} 
                    m={1} 
                    borderRadius="lg"
                    bgColor={!self ? "grey-200":"white"}
                >
                    <Skeleton width={'100%'} animation="wave"/>
                    <SoftBox display="flex" flexDirection="row" alignItems="end" justifyContent="flex-end" p={1}>
                        <Skeleton width={30} animation="wave"/>&nbsp;
                        <Skeleton width={60} animation="wave"/>
                    </SoftBox>
                </SoftBox>
            </Grid>
        </Grid>
    );
}
export default SkeletonItemMessage;