import { useState } from "react";
import HeadCell from "@/components/reactTable/HeadCell";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
//Mui Components
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
//Store
import useSoftUIStore from "@/store/softUIStore";
//My Componentz
import NoteForm from "./NoteForm";
import { Note } from "@/models/Prospectus";
interface NotesProps {
    notes: Note[];
    addNote: (note: Note) => void;
}
const Notes = ({notes, addNote}: NotesProps) => {
    const { sidenavColor } = useSoftUIStore();

    const [openModal, setOpenModal] = useState<boolean>(false);
    
    
    const handleNewNote = () => {
        setOpenModal(true);
    }
    const handleCloseNewNote = () => {
        setOpenModal(false);
    }
    return (
        <Card>
            <NoteForm openModal={openModal} handleClose={handleCloseNewNote} addNote={addNote} />
            <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                <SoftBox>
                    <SoftTypography variant="h5" fontWeight="bold">Notas</SoftTypography>
                    <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                </SoftBox>
                <SoftButton color={sidenavColor} variant="contained" size={"small"} onClick={handleNewNote}>Nueva Nota</SoftButton>
            </SoftBox>
            <TableContainer sx={{ boxShadow: "none" }}>
                <Table>
                    <SoftBox component="thead">
                        <TableRow>
                            <HeadCell width={'auto'}>Nota</HeadCell>
                            <HeadCell width={'auto'}>Operador</HeadCell>
                            <HeadCell width={'auto'}>Fecha</HeadCell>
                        </TableRow>
                    </SoftBox>
                    <TableBody>
                        {
                            notes.map((note, index) => (
                                <TableRow key={index}>
                                    <TableCell
                                        width="auto"
                                    >
                                        {note.body}
                                    </TableCell>
                                    <TableCell>
                                        {note.creationBy}
                                    </TableCell>
                                    <TableCell>
                                        {note.creationOn}
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
}
export default Notes;