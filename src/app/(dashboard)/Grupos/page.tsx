'use client';
import Link from "next/link";
//SoftUI Components
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
//Material-UI Components
import Card from "@mui/material/Card";
import useSoftUIStore from "@/store/softUIStore";
import { useEffect, useState } from "react";
import { ColumnDef, SortingState } from "@tanstack/react-table";
import { BlackList, Group, Paginate } from "@/models";
import { ReactTable } from "@/components/reactTable";
import Tooltip from "@mui/material/Tooltip";
//icons
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';

import Fetch from "@/tools/fetch";
import SoftAvatar from "@/components/SoftAvatar";
import useText from "@/tools/useText";
import Modal from "@mui/material/Modal";
import PhoneModal from "@/components/pages/blackList/ModalNew";
import { Toaster, toast } from "sonner";
import Swal from "sweetalert2";
import SoftBadge from "@/components/SoftBadge";
import Grow from "@mui/material/Grow";
const BlackListPage = () => {
    const { dateFormat, phoneFormat, setText }=useText();
    const { sidenavColor } = useSoftUIStore();
    const [ page, setPage ] = useState<number>(1);
    const [ size, setSize ] = useState<number>(10);
    const [ sort, setSort ] = useState<SortingState>( [ { id: 'name', desc: false } ] );
    const [ filter, setFilter ] = useState<string>('');
    const [ loading, setLoading ] = useState<boolean>(true);
    const [ openModal, setOpenModal ] = useState<boolean>(false);
    const [ tableInfo, setTableInfo ] = useState<Paginate<Group>>({
        register:   [],
        total:      0,
        start:      0,
        end:        0,
        pages:      0,
        page:       1
    });
    const handleClose = (success?: boolean)=>{
        setOpenModal(false);
        if(success==true){
            let sorting ='';
            if(sort.length>0)
                sorting=`{${sort[0].id}:${sort[0].desc===true?"-1":"1"}}`;
            else 
                sorting=`{}`;
            pagination(filter, page, size, sorting);
            toast.success(
                <SoftBox p={1} display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                    <SoftTypography  variant="caption">Se agrego correctamente a la lista negra</SoftTypography>
                </SoftBox>
            );
        }
        
    }
    const handleDelete = (id: string)=>{
        const newSwal = Swal.mixin({
            customClass: {
              confirmButton: "button button-success",
              cancelButton: "button button-error",
            },
            buttonsStyling: false,
        });
        newSwal.fire({
            title: "¿Estás seguro?",
            text: "¡No podrás revertir esto!",
            showCancelButton: true,
            confirmButtonText: "Si, Eliminarlo",
            cancelButtonText: "No, Cancelar",
            reverseButtons: true,
            showLoaderOnConfirm: true,
            preConfirm: (arg) => {
                newSwal.showLoading();
                try {
                    return Fetch({url: `/api/BlackList/Delete`, body: JSON.stringify({id:id}), method: 'POST'})
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                if(!result.value!.ok){
                    const message = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                let sorting ='';
                if(sort.length>0)
                    sorting=`{${sort[0].id}:${sort[0].desc===true?"-1":"1"}}`;
                else 
                    sorting=`{}`;
                pagination(filter, page, size, sorting);
                newSwal.fire("Eliminado!", "El teléfono ha sido eliminado", "success")
            }
        });
    }

    const columns:ColumnDef<Group>[]= [
        {
            accessorKey:'name',
            header:'Nombre'
        },
        {
            accessorKey:'fileName',
            header:'Archivo'
        },
        {
            id:'phonesCount',
            header:()=><SoftBox display="flex" alignItems="center" justifyContent="center" >Teléfonos</SoftBox>,
            cell: (cell)=>(
                <SoftBox display="flex" alignItems="center" justifyContent="center" >
                    <SoftBadge color="info" size="md"  variant="contained" badgeContent={cell.row.original.phonesCount} max={9999} />
                </SoftBox>
            )
        },
        {
            id:'creation_on',
            accessorKey:'creation_on',
            header:'Fecha de Creación',
            cell: (cell)=>(
                <SoftTypography variant="caption" color="secondary">{dateFormat(cell.row.original.creationOn.toString())}</SoftTypography>
            )
        },
        {
            id:'actions',
            header:()=><SoftBox display="flex" alignItems="center" justifyContent="end" >Acciones</SoftBox>,
            enableSorting:false,
            cell: (cell)=>(
                <SoftBox display="flex" alignItems="center" justifyContent="end" >
                    <Tooltip title="Ver detalles">
                        <SoftButton variant="contained" color="info" iconOnly size="small" component={Link} href={`/Grupos/Detalles/${cell.row.original.id}`}>
                            <VisibilityIcon/>
                        </SoftButton>
                    </Tooltip>&nbsp;
                    <Tooltip title="Eliminar">
                        <SoftButton variant="contained" color="error" iconOnly size="small" onClick={()=>{handleDelete(cell.row.original.id);}}>
                            <DeleteIcon/>
                        </SoftButton>
                    </Tooltip>
                </SoftBox>
            )
        }
    ];
    const pagination = (filter: string, page: number, size: number, sort: string) => {
        Fetch({url: `/api/Groups/Paginate?size=${size}&page=${page}&search=${filter}&sort=${sort}`}).then(async (response)=>{
            if(response.ok){
                const res = await response.json();                
                setTableInfo({
                    register: res.register,
                    total: res.total,
                    start: res.start,
                    end: res.end,
                    pages: res.pages,
                    page: res.page
                });
                setPage(res.page);
            }
        }).catch((error)=>{
            console.error(error);
        }).finally(()=>{
            setLoading(false);
        });
    }
    
    useEffect(()=>{
        let sorting ='';
        if(sort.length>0)
            sorting=`{${sort[0].id}:${sort[0].desc===true?"-1":"1"}}`;
        else 
            sorting=`{}`;
        pagination(filter, page, size, sorting); 
    },[filter, page,  size, sort]);
    return (
        <Grow in>
            <div>
                <SoftBox pt={3} pb={3}>
                    <Toaster richColors  />
                    <PhoneModal openModal={openModal} handleClose={handleClose}/>
                    <SoftBox mb={3}>
                        <Card>
                            <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                                <SoftBox>
                                    <SoftTypography variant="h5" fontWeight="bold">Grupos</SoftTypography>
                                    <SoftTypography variant="button" fontWeight="regular" color="text">Lista de grupos para enviar teléfonos masivos</SoftTypography>
                                </SoftBox>
                                <SoftButton color={sidenavColor} variant="contained" size={"small"} component={Link} href="/Grupos/Nuevo">Nuevo Grupo</SoftButton>
                            </SoftBox>
                            <ReactTable
                                data={tableInfo.register}
                                columns={columns}
                                loading={loading}
                                pages={tableInfo.pages}
                                page={page}
                                size={size}
                                start={tableInfo.start}
                                end={tableInfo.end}
                                total={tableInfo.total}           
                                setSize= {setSize}
                                sorting= {sort}
                                setPage={setPage}
                                setSort= {setSort}
                                setFilter ={setFilter}
                            />
                        </Card>
                    </SoftBox>
                </SoftBox>
            </div>
        </Grow>
    );
}
export default BlackListPage;
