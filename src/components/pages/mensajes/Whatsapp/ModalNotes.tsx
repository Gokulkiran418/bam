import { useEffect, useState } from "react";
//Soft UI Components
import HeadCell from "@/components/reactTable/HeadCell";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
//Service
import useWhatsappNoteService from "@/service/useWhatsappNote";
//Stores
import useWhatsappStore from "@/store/whatsappStore";
//Material Components
import Box from "@mui/material/Box";
import Grow from "@mui/material/Grow";
import Modal from "@mui/material/Modal";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Tooltip from "@mui/material/Tooltip";
//Ny Components
import ModalNewNote from "@/components/pages/mensajes/Whatsapp/ModalNewNote";
//Mui Icons
import DeleteIcon from '@mui/icons-material/Delete';
//
import { Alert } from '@/tools/Alert';
import useAxios from "@/hooks/useAxios";
import { WhatsappNote } from "@/models/WhatsappNote";
interface ModalNotesProps {
    openModal: boolean;
    handleClose: () => void;
    handleOpen: () => void;
}

const ModalNotes = ({ openModal, handleClose, handleOpen }: ModalNotesProps) => {
    const [openModalNewNote, setOpenModalNewNote] = useState<boolean>(false);
    const { contact } = useWhatsappStore();
    const style = {
        position: 'absolute',
        top: '35%',
        left: '35%',
        transform: 'translate(-50%, -50%)',
        width: 800,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: '10px',
    };
    
    const { loading, data: notes, error, execute } = useAxios<WhatsappNote[]>({});
    const { loading: loadingDelete, data, error: errorDelete, execute: executeDelete } = useAxios<WhatsappNote>({});

    const handleOpenModalNewNote = () => {
        setOpenModalNewNote(true);
        handleClose();
    }

    const handleCloseNewNote = () => {
        setOpenModalNewNote(false);
        execute({
            url: `/api/WhatsappNotes/Get/${contact?.phoneNumber}`,
            method: `GET`
        });
        handleOpen();
    }

    const handleDeleteNote = (id: string) => {
        const alert = new Alert();
        alert.showConfirmation(
            "¿Estás seguro?",
            "¡No podrás revertir esto!",
            async () => {
                await executeDelete({
                    url: `/api/WhatsappNotes/Delete/${id}`,
                    method: `POST`
                });
               
            },
            async () => {
                alert.showSuccess("Nota eliminada", "Elimanada correctamente");
                execute({
                    url: `/api/WhatsappNotes/Get/${contact?.phoneNumber}`,
                    method: `GET`
                });
            }
        )
    }
    useEffect(() => {
        if(openModal){
            execute({
                url: `/api/WhatsappNotes/Get/${contact?.phoneNumber}`,
                method: `GET`
            });
        }
    }, [openModal]);
    return (
        <>
            <ModalNewNote openModal={openModalNewNote} handleClose={handleCloseNewNote} />
            <Modal
                aria-labelledby="transition-modal-title"
                aria-describedby="transition-modal-description"
                open={openModal}
                onClose={() => { handleClose(); }}
                closeAfterTransition
            >
                <Grow in={openModal}>
                    <Box
                        sx={style}
                    >
                        <SoftBox pb={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                            <SoftTypography variant="h5">Notas</SoftTypography>
                            <SoftButton size="small" color="info" onClick={handleOpenModalNewNote}>Agregar nueva nota</SoftButton>
                        </SoftBox>
                        <Table>
                            <SoftBox component="thead">
                                <TableRow>
                                    <HeadCell
                                        width={'auto'}
                                    >
                                        Nota
                                    </HeadCell>
                                    <HeadCell
                                        width={'auto'}
                                    >
                                        usuario
                                    </HeadCell>
                                    <HeadCell>
                                        <SoftBox display="flex" alignItems="center" justifyContent="end" >Acciones</SoftBox>
                                    </HeadCell>
                                </TableRow>
                            </SoftBox>
                            <TableBody>
                                {
                                    (notes ?? []).map((row, index) => (
                                        <TableRow key={`row_${index}`} className='border-b transition duration-300 ease-in-out hover:bg-gray-100 dark:hover:bg-navy-600'>
                                            <TableCell className="min-w-[150px] border-white/0 py-3 pr-4 text-sm font-bold text-navy-700 dark:text-white">
                                                {row.note}
                                            </TableCell>
                                            <TableCell className="min-w-[150px] border-white/0 py-3 pr-4 text-sm font-bold text-navy-700 dark:text-white">
                                                {row.creationBy}
                                            </TableCell>
                                            <TableCell>
                                                <SoftBox display="flex" alignItems="center" justifyContent="end" >
                                                    <Tooltip title="Eliminar">
                                                        <SoftButton variant="contained" color="error" iconOnly size="small" onClick={() => handleDeleteNote(row.id)}>
                                                            <DeleteIcon />
                                                        </SoftButton>
                                                    </Tooltip>
                                                </SoftBox>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                }
                            </TableBody>
                        </Table>
                    </Box>
                </Grow>
            </Modal>
        </>
    );
}
export default ModalNotes;