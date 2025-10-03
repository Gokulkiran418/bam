import { toast } from 'sonner';

import WhatsAppIcon from '@mui/icons-material/WhatsApp';

import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
interface INotification {
    showSuccess(title: string, message: string, icon?: React.ReactNode, options?: { duration?: number }): void;
    showError(message: string, options?: { duration?: number }): void;
    showInfo(title: string, message: string, icon?: React.ReactNode, options?: { duration?: number }): void;
    showWarning(message: string, options?: { duration?: number }): void;
}

export default class Notification implements INotification {
    showSuccess(title: string, message: string, icon?: React.ReactNode, options?: { duration?: number }): void {
        toast.success(
            <SoftBox p={1} display="flex" flexDirection="row">
                <SoftBox display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold" variant="caption" > {title} </SoftTypography>
                    <SoftTypography variant="caption"> {message} </SoftTypography>
                </SoftBox>
                <SoftBox 
                    display="flex" 
                    justifyContent="flex"
                    alignItems="center"
                >
                    {icon}
                </SoftBox>
            </SoftBox>
            , { duration: options?.duration }
        );
    }

    showError(message: string, options?: { duration?: number }): void {
        toast.error(message, { duration: options?.duration });
    }

    showInfo(title: string, message: string, icon?: React.ReactNode, options?: { duration?: number }): void {
        toast.info(
            <SoftBox p={1} display="flex" flexDirection="row">
                <SoftBox display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold" variant="caption" > {title} </SoftTypography>
                    <SoftTypography variant="caption"> {message} </SoftTypography>
                </SoftBox>
                <SoftBox 
                    display="flex" 
                    justifyContent="flex"
                    alignItems="center"
                >
                    {icon}
                </SoftBox>
            </SoftBox>
            , { duration: options?.duration }
        );
    }

    showWarning(message: string, options?: { duration?: number }): void {
        toast.warning(message, { duration: options?.duration });
    }
}