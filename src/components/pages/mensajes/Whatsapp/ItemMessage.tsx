import { useCallback, useState } from "react";
import Image from "next/image";
//Libraries
import mime from 'mime';
//Soft UI components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";
//Mui Components
import Grid from '@mui/material/Grid2';
//icons
import CheckIcon from '@mui/icons-material/Check';
import DownloadIcon from '@mui/icons-material/Download';
//Models
import { Whatsapp } from "@/models";
//Store
import useWhatsappStore from "@/store/whatsappStore";
import useSoftUIStore from "@/store/softUIStore";
interface MessageProps {
    message: Whatsapp;
    handleViewerToggle: (image: string) => void;
}
const ItemMessage = ({message, handleViewerToggle}: MessageProps) =>{
    const { phone, setImagesLoaded } = useWhatsappStore();
    const { darkMode }= useSoftUIStore();
    const [ phoneNumber ] = useState<string>(phone!=undefined ? `${phone.dial}${phone.phone}`:"");
    const downloadFile = (attachment: string) => {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${attachment}`;
        window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/Telnyx/GetVideoFromUrl?videoUrl=${url}`, '_blank', 'noopener,noreferrer');
    }
    const handleImageLoad = useCallback(() => {
        setImagesLoaded(1);
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);
    return (
        <Grid container>
            <Grid size={5}  offset={message.from.replace("+","") === phoneNumber ? 7:0} >
                <SoftBox 
                    display="flex-wrap" 
                    flexDirection="column" 
                    alignItems="start" 
                    shadow="md" 
                    p={2} 
                    m={1}
                    mb={0.5} 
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
                            let mimeType = mime.getType(attachment);
                            if(mimeType && mimeType.includes("image")){
                                return (
                                    <Image
                                        key={attachment}
                                        src={`${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${attachment}`}
                                        width={150}
                                        height={150}
                                        onLoad={handleImageLoad}
                                        alt="sms"
                                        style={{'cursor':'pointer', width: '100%', height: 'auto', borderRadius: '10px'}}
                                        onClick={e=>handleViewerToggle(attachment)}
                                    />
                                )
                            }
                            if(mimeType && mimeType.includes("video"))
                            {
                                return (
                                    <video key={attachment} width="100%" onClick={e=>handleViewerToggle(attachment)} height="auto">
                                        <source src={`${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${attachment}`} type={mimeType}/>
                                    </video>
                                )
                            }
                            if(mimeType && mimeType.includes("audio")){
                                return (
                                    <audio key={attachment}  controls>
                                        <source src={`${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${attachment}`} type={mimeType}/>
                                    </audio>
                                );
                            }
                            if( mimeType && mimeType == "application/pdf"){
                                const pdfUrl = `${process.env.NEXT_PUBLIC_API_URL}/Whatsapp/${attachment}`;
                                const viewerUrl = `https://docs.google.com/viewer?url=${pdfUrl}&embedded=true`;
                                return (
                                    <iframe key={attachment} src={viewerUrl} width="100%" height={350}  style={{ border: 'none' }}/>
                                )
                            }
                            else if( mimeType && mimeType.includes("application") ){
                                return (
                                    <SoftButton key={attachment} color="dark" onClick={()=>downloadFile(attachment)}>
                                        <DownloadIcon/>{''}Descargar archivo
                                    </SoftButton>
                                );
                            }
                        })
                    }
                    <SoftTypography variant="body2">{message.body}</SoftTypography>
                    <SoftBox display="flex" flexDirection="row" alignItems="end" justifyContent="end">
                        <SoftBox display="flex" flexDirection="row" alignItems="center">
                            <CheckIcon sx={{fontSize:"30"}}/>
                            <SoftTypography variant="caption">{message.hour}</SoftTypography>
                        </SoftBox>                        
                    </SoftBox>
                </SoftBox>
                <SoftBox display="flex" flexDirection="row" alignItems="end" justifyContent="end" mb={1} px={2}>
                    { message.from.replace("+","") === phoneNumber && <SoftTypography variant="caption" color="secondary" verticalAlign="middle"> enviado por {message.creationBy}</SoftTypography>}
                </SoftBox>
            </Grid>
        </Grid>
    );
}
export default ItemMessage;