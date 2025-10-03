'use client';
import SoftBox from "@/components/SoftBox";
import AppBar from "@mui/material/AppBar";
import Grid from "@mui/material/Grid2";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { SyntheticEvent, useState } from "react";
//Icons
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import SmsIcon from '@mui/icons-material/Sms';
import SMS from "@/components/pages/mensajes/SMS";
import Whatsapp from "@/components/pages/mensajes/Whatsapp";
import useSoftUIStore from "@/store/softUIStore";

const Page = () => {
    const { darkMode } = useSoftUIStore();
    const [value, setValue] = useState<number>(0);
    const handleChange = (event: SyntheticEvent, newValue:number) => {
        setValue(newValue);
    };
    return (
        <Grid container>
            <Grid size={{xs:12, sm:8, lg:4}} mt={3}>
                <AppBar position="static">
                    <Tabs orientation={"horizontal"} value={value} onChange={handleChange}>
                        <Tab label={ <SoftBox display="flex" alignItems="center" color={darkMode?"light":undefined} ><SmsIcon/>SMS</SoftBox>}/>
                        <Tab label={ <SoftBox display="flex" alignItems="center" color={darkMode?"light":undefined}><WhatsAppIcon/> Whatsapp</SoftBox>} />
                   </Tabs>
                </AppBar>
            </Grid>
            <Grid size={12}>
                <SoftBox role="tabpanel" hidden={value!==0} p={3}>                    
                    <SMS/>                    
                </SoftBox>
                <SoftBox role="tabpanel" hidden={value!==1} p={3}>                    
                    <Whatsapp/>                    
                </SoftBox>
            </Grid>
        </Grid>
    )
};
export default Page;