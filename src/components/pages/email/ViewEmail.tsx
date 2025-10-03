'use client';
//Mui components
import AppBar from '@mui/material/AppBar';
import Grow from '@mui/material/Grow';
import Card from '@mui/material/Card';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
//Soft UI Dashboard PRO React components
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import SoftAvatar from '@/components/SoftAvatar';
//Icons
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
//Models
import { Email } from '@/models';
interface ViewEmailProps {
    selectedEmail: Email;
    setSelectedEmail: (email: Email | null) => void;

}
const ViewEmail = ({selectedEmail, setSelectedEmail}: ViewEmailProps) => {
    //array de meses
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return (
        <Grow in>
            <Card>
                <AppBar position="static">
                    <Toolbar>
                        <SoftBox display="flex" flexDirection="row" justifyContent="space-between" alignItems="center">
                            <IconButton
                                size="large"
                                edge="start"
                                color="inherit"
                                aria-label="open drawer"
                                sx={{ mr: 2 }}
                                onClick={()=>setSelectedEmail(null)}
                            >
                                <ArrowBackIcon/>
                            </IconButton>                                              
                        </SoftBox>
                    </Toolbar>
                </AppBar>
                <div style={{maxHeight:'calc(100vh - 300px)', overflow: "auto"}}>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox display="flex" flexDirection="column" width="100%">
                            <SoftTypography variant="h4" fontWeight="bold" mb={2}>{selectedEmail?.subject}</SoftTypography>
                            <SoftBox display="flex" flexDirection="row" justifyContent="space-between" >
                                <SoftBox display="flex" flexDirection="row" alignItems="center">
                                    <SoftAvatar bgColor={'dark'} size='md'>{ selectedEmail.folders.includes("Enviados") ? selectedEmail?.to[0].name[0] : selectedEmail?.from[0].name[0]}</SoftAvatar>&nbsp;
                                    <SoftBox>
                                        <SoftTypography variant="button" fontWeight="bold" color="dark">{ selectedEmail.folders.includes("Enviados") ? selectedEmail.to[0].name :  selectedEmail?.from[0].name}</SoftTypography>&nbsp;
                                        <SoftTypography variant="button" fontWeight="regular" color="text">{selectedEmail.folders.includes("Enviados") ? `<${selectedEmail?.to[0].address}>` :`<${selectedEmail?.from[0].address}>`}</SoftTypography>   
                                    </SoftBox>
                                </SoftBox>
                                <SoftTypography variant="button" fontWeight="regular" color="text">{`${new Date(selectedEmail?.date??"").getDate()} de ${months[new Date(selectedEmail?.date??"").getMonth()]}`} del {`${new Date(selectedEmail?.date??"").getFullYear()}`}</SoftTypography>
                            </SoftBox>
                        </SoftBox>                                
                    </SoftBox>
                    <SoftBox p={3}>
                        { 
                            selectedEmail && (
                                <div dangerouslySetInnerHTML={{__html:selectedEmail.htmlBody}}/>
                            )
                        }
                    </SoftBox>
                </div>
            </Card>
        </Grow>
    );
};
export default ViewEmail;