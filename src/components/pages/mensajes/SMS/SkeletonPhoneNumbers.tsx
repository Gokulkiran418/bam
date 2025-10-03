import SoftBox from '@/components/SoftBox';
import Skeleton from '@mui/material/Skeleton';
const SkeletonPhoneNumbers = () => {
    return (
        <>
            <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <Skeleton variant="text" width={150} height={20} animation="wave" />
            </SoftBox>
            <Skeleton variant="rounded" width={'100%'} height={40} animation="wave" />
       
        </>
    );
};
export default SkeletonPhoneNumbers;