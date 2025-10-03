import SoftBox from "@/components/SoftBox";
//Mui components
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
//icons
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SettingsIcon from "@/examples/Icons/Settings";

import { useState } from "react";
import ModalNotes from "./ModalNotes";
import ModalStatus from "./ModalStatus";

const MenuSettings = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [openModalNotes, setOpenModalNotes] = useState<boolean>(false);
    const [openModalStatus, setOpenModalStatus] = useState<boolean>(false);

    const open = Boolean(anchorEl);

    
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
    const handleCloseMenu = () => setAnchorEl(null);
    
    const handleOpenModalNotes = () =>  setOpenModalNotes(true);
    const handleCloseModalNotes = () => setOpenModalNotes(false);

    const handleOpenModalStatus = () =>  setOpenModalStatus(true);
    const handleCloseModalStatus = () => setOpenModalStatus(false);
    return (
        <>
            <ModalNotes openModal={openModalNotes} handleClose={handleCloseModalNotes} handleOpen={handleOpenModalNotes}/>
            <ModalStatus openModal={openModalStatus} handleClose={handleCloseModalStatus} />
            <IconButton size="small" onClick={handleClick}  >
                <SettingsIcon size="20px" color="dark" />
            </IconButton>
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleCloseMenu}
                MenuListProps={{
                    'aria-labelledby': 'basic-button',
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <MenuItem onClick={handleOpenModalStatus}>
                    <SoftBox
                        width="2.25rem"
                        mt={0.25}
                        mr={1}
                        mb={0.25}
                        borderRadius="lg"
                    >
                        <CheckCircleIcon fontSize="small" />
                    </SoftBox>
                    <SoftBox>
                        Estatus
                    </SoftBox>
                </MenuItem>
                <MenuItem onClick={handleOpenModalNotes}>
                    <SoftBox
                        width="2.25rem"
                        mt={0.25}
                        mr={1}
                        mb={0.25}
                        borderRadius="lg"
                    >
                        <NoteAltIcon fontSize="small" />
                    </SoftBox>
                    <SoftBox>
                        Notas
                    </SoftBox>
                </MenuItem>
            </Menu>
        </>
    );
}
export default MenuSettings;