'use client';
//Soft UI
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
//Mui components
import AppBar from "@mui/material/AppBar";
import Card from "@mui/material/Card";
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid";
import Grow from "@mui/material/Grow";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Pagination from "@mui/material/Pagination";
import Toolbar from "@mui/material/Toolbar";
import { Theme } from "@mui/material/styles";
//Icons
import RefreshIcon from '@mui/icons-material/Refresh';
//Models
import { Email, Paginate } from "@/models";
import ListItem from "@mui/material/ListItem";
interface ListEmailProps {
    loading: boolean;
    tableInfo: Paginate<Email>;
    timeElapsed: string;
    setPage: (value: number) => void;
    sync: () => void;
    handleClick: (email: Email) => void;
}
const ListEmail = ( { loading, tableInfo, timeElapsed,  handleClick, setPage, sync } : ListEmailProps ) => {
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return (
        <Grow in>
            <Card>
                <AppBar position="static">
                    <Toolbar>
                        <SoftBox display="flex" flexDirection="row" justifyContent="space-between" alignItems="center" width="100%">
                            <SoftBox>
                                <IconButton
                                    size="large"
                                    edge="start"
                                    color="inherit"
                                    aria-label="open drawer"
                                    sx={{ mr: 2 }}
                                    onClick={()=>sync()}
                                >
                                    <RefreshIcon/>
                                </IconButton>
                                <Fade in={loading}>
                                    <CircularProgress color="inherit" size={"20px"} />
                                </Fade>
                            </SoftBox>                                                
                            <SoftTypography variant="caption" fontWeight="bold">{timeElapsed}</SoftTypography>
                        </SoftBox>
                    </Toolbar>
                </AppBar>
                <List>
                    <ListItem>
                        <Grid container>
                            <Grid md={3} px={2}>
                                <SoftTypography variant={"button"}>De</SoftTypography>
                            </Grid>
                            <Grid md={7} px={2}>
                                <SoftBox display="flex">
                                    <SoftTypography variant={"button"}>Asunto</SoftTypography>
                                </SoftBox>
                                <SoftBox display="flex">
                                </SoftBox>
                            </Grid>
                            <Grid md={2} px={2} container justifyContent="flex-end">
                                <SoftTypography variant={"button"}>Fecha</SoftTypography>
                            </Grid>
                        </Grid>
                    </ListItem>                    
                    {
                        tableInfo.register.map(email => (
                            <ListItemButton 
                                key={email.messageId} 
                                onClick={()=>handleClick(email)} 
                                selected={email.isRead}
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
                                divider 
                                dense 
                            >
                                <Grid container>
                                    <Grid md={3}>
                                        <SoftTypography variant={"button"} color="text">{email.from[0].name}</SoftTypography>
                                    </Grid>
                                    <Grid md={7}>
                                        <SoftBox display="flex">
                                            <SoftTypography variant={"button"} color="text">{email.subject}</SoftTypography>
                                        </SoftBox>
                                        <SoftBox display="flex">
                                        </SoftBox>
                                    </Grid>
                                    <Grid md={2} container justifyContent="flex-end">
                                        <SoftTypography variant={"button"} color="text">{`${new Date(email.date).getDate()} de ${months[new Date(email.date).getMonth()]} ${new  Date(email.date).getHours()}:${new  Date(email.date).getMinutes()}`}</SoftTypography>
                                    </Grid>
                                </Grid>
                            </ListItemButton>
                        ))
                    }
                </List>
                <SoftBox
                    display="flex"
                    flexDirection={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    p={ 3}
                >
                    <SoftBox mb={{ xs: 3, sm: 0 }}>
                        <SoftTypography variant="button" color="secondary" fontWeight="regular">
                            Mostrando {tableInfo.start} al {tableInfo.end} de {tableInfo.total} registro(s)                        
                        </SoftTypography>
                    </SoftBox>
                    <Pagination count={tableInfo.pages} color={'info' as any} variant='outlined' onChange={(e, value)=>{ setPage(value); }} />
                </SoftBox>
            </Card>
        </Grow>
    );
};
export default ListEmail;