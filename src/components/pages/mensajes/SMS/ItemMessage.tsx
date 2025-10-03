import React, { useCallback, useState } from "react";
import Image from "next/image";

//Soft UI Components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";
//Mui Components
import Grid from '@mui/material/Grid2';
//icons
import CheckIcon from '@mui/icons-material/Check';
import DownloadIcon from '@mui/icons-material/Download';
//Models
import { Message } from "@/models";
//Store
import useSmsStore from "@/store/smsStore";
import useSoftUIStore from "@/store/softUIStore";
interface MessageProps {
    message: Message;
    handleViewerToggle: (image: string) => void;
}

const ItemMessage = ({message, handleViewerToggle}: MessageProps) =>{
    const { phone, setImagesLoaded } = useSmsStore();
    const { darkMode } = useSoftUIStore();
    const [ phoneNumber ] = useState<string>(phone!=undefined ? `${phone.dial}${phone.phone}`:"");
    const downloadFile = (attachment: string) => {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/Telnyx/${attachment}`;
        window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/Telnyx/GetVideoFromUrl?videoUrl=${url}`, '_blank', 'noopener,noreferrer');
    }
    const handleImageLoad = useCallback(() => {
        setImagesLoaded(1);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    ///size={5} mdOffset={message.from.replace("+","") === phoneNumber ? 7:0}
    return (
        <Grid container>

            <Grid  size={5} offset={message.from.replace("+","") === phoneNumber ? 7:0} >
                <SoftBox 
                    display="flex-wrap" 
                    flexDirection="column" 
                    alignItems="start" 
                    shadow="md" 
                    p={2} 
                    m={1} 
                    borderRadius="lg"
                    bgColor={message.from.replace("+","") === phoneNumber ? (darkMode?  'grey-800': "grey-200"): (darkMode? "grey-600":"white")}
                >
                    {
                        message.attachment && message.attachment.map((attachment, index)=>{
                            if(attachment.endsWith(".3gpp")){
                               return  (
                                    <SoftButton key={attachment} color="dark" onClick={()=>downloadFile(attachment)}>
                                        <DownloadIcon/>{''}Descargar video
                                    </SoftButton>
                                )
                            }
                            if(attachment.endsWith(".pdf")){
                                return (
                                    <iframe key={attachment} src={`${process.env.NEXT_PUBLIC_API_URL}/Telnyx/${attachment}`} width="100%" height={350}
                                            style={{border: 'none'}}/>
                                )
                            }
                            return (
                                    <Image
                                        key={attachment}
                                        src={`${process.env.NEXT_PUBLIC_API_URL}/Telnyx/${attachment}`}
                                        width={150}
                                        height={150}
                                        onLoad={handleImageLoad}
                                        alt="sms"
                                        style={{'cursor':'pointer', width: '100%', height: 'auto', borderRadius: '10px'}}
                                        onClick={e=>handleViewerToggle(attachment)}
                                    />
                            )
                        })
                    }
                    <SoftTypography variant="body2">{message.body}</SoftTypography>
                    <SoftBox display="flex" flexDirection="row" alignItems="end" justifyContent="flex-end">
                        <CheckIcon fontSize="small"/>
                        <SoftTypography variant="caption">{message.hour}</SoftTypography>
                    </SoftBox>
                </SoftBox>
            </Grid>
        </Grid>
    );
}
export default ItemMessage;