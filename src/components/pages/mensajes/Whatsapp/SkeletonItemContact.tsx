//Soft ui Components
import SoftBox from "@/components/SoftBox";
//Libraries
import { Skeleton } from "@mui/material";

const SkeletonItemContact = () => {
    return (
        <SoftBox 
            borderRadius="md" 
            bgColor={"transparent"}
            variant="contained" 
            mx={3}
            my={1}
            p={1} 
            display="flex" 
            flexDirection="row" 
            justifyContent="space-between" 
            alignItems="center"
            sx={{ "&:hover": { cursor: "pointer",  } }}
        >          
            <SoftBox display="flex" flexDirection="row" alignItems="center">
                <Skeleton variant="rounded" width={50} height={50}/>
                <SoftBox color="white" display="flex" flexDirection="column" ml={1}>
                    <Skeleton variant="text" width={300} height={25} animation="wave"/>
                    <Skeleton variant="text" width={100} height={15} animation="wave"/>
                    <Skeleton variant="text" width={'100%'} height={15} animation="wave"/>
                </SoftBox>
            </SoftBox>
            <Skeleton variant="circular" width={25} height={25}/>
        </SoftBox>
    );
}
export default SkeletonItemContact;