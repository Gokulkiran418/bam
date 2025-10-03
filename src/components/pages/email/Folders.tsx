'use client';
import { useState } from "react";
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
//Models
import { EmailFolder } from "@/models";
//MUI Components
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { Theme } from "@mui/material/styles";
//My components
import ModalNewEmail from "@/components/pages/email/ModalNewEmail";
import { Grow, ListItem, Skeleton } from "@mui/material";
interface FolderProps{
    folders: EmailFolder[];
    loading: boolean;
    selectedFolder: string |  null;
    handleClick: (folder: string) => void;
}
const Folders = ( { folders, loading, selectedFolder, handleClick }: FolderProps) => {
    const [ openModal, setOpenModal ] = useState(false);
    const handleClickSend = ()=> {
        setOpenModal(true);
    }
    return (
        <SoftBox mb={3}>
            <ModalNewEmail openModal={openModal} handleClose={()=>setOpenModal(false)}/>
            <Card>
                <SoftBox px={3} py={1}>
                    <SoftButton 
                        color='info' 
                        onClick={handleClickSend}
                        fullWidth
                    >
                        Redactar
                    </SoftButton>
                </SoftBox>
                <Divider/>
                <SoftBox px={3} py={1}>
                    <SoftTypography variant="h6" fontWeight="bold">Folders</SoftTypography>
                </SoftBox>                
                <List>
                    { 
                        !loading && (folders??[]).map(folder => (
                            <Grow in key={folder.name}>
                                <ListItemButton                                
                                    onClick={() => handleClick(folder.name)} 
                                    selected={folder.name==selectedFolder}
                                    sx={    
                                        ({ palette: { grey } }:Theme)=>({
                                            '&.Mui-selected': {
                                                backgroundColor: grey[200],
                                                '&:hover': {
                                                    backgroundColor: grey[400],
                                                }
                                            }
                                        })
                                    }
                                >                
                                    <ListItemText primary={folder.name}  />
                                </ListItemButton>
                            </Grow>
                        ))                        
                    }
                    {
                        loading && [...new Array(10)].map((_, index) => (                          
                            <ListItem key={index}>
                                <ListItemText 
                                    primary={<Skeleton variant="rounded"/>} 
                                    sx={({ palette: { grey } }:Theme)=>({
                                        '&.Mui-selected': {
                                            backgroundColor: grey[200],
                                            '&:hover': {
                                                backgroundColor: grey[400],
                                            }
                                        },
                                        p:.7
                                    })} 
                                />
                            </ListItem>
                         ))
                    }
                </List>
            </Card>
        </SoftBox>
    );
}
export default Folders;