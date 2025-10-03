'use client';
import Link from 'next/link';
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import { ReactTable } from "@/components/reactTable";
import { Paginate, Campaign } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import useText from "@/tools/useText";
import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import { ColumnDef, SortingState } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";
//icons
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';

import Fetch from "@/tools/fetch";
import SoftBadge from "@/components/SoftBadge";
import Swal from 'sweetalert2';
const Page = () => {
    const { dateFormat }=useText();
    const { sidenavColor } = useSoftUIStore();
    const [ page, setPage ] = useState<number>(1);
    const [ size, setSize ] = useState<number>(10);
    const [ sort, setSort ] = useState<SortingState>( [ { id: 'name', desc: false } ] );
    const [ filter, setFilter ] = useState<string>('');
    const [ loading, setLoading ] = useState<boolean>(true);    
    const [ tableInfo, setTableInfo ] = useState<Paginate<Campaign>>({
        register:   [],
        total:      0,
        start:      0,
        end:        0,
        pages:      0,
        page:       1
    });
    const newSwal = Swal.mixin({
        customClass: {
          confirmButton: "button button-success",
          cancelButton: "button button-error",
        },
        buttonsStyling: false,
    });
    const columns:ColumnDef<Campaign>[]= [
        {
            accessorKey:'name',
            header:'Nombre'
        },
        {
            accessorKey:'message',
            header:'Mensajes',
            cell: (cell)=>(
                <div style={{overflow: "hidden", textOverflow: "ellipsis", width: '790px'}}>
                    <SoftTypography variant="caption" color="secondary">{cell.row.original.message}</SoftTypography>
                </div>
            )            
        },
        {
            accessorKey:'status',
            header:'Estado',
            cell: (cell)=>{
                let status = "";
                let currentColor:  "success" | "warning"="warning";
                if (cell.row.original.status === "Incomplete") {
                    status = "Incompleto";
                    currentColor ="warning";
                }
                if (cell.row.original.status === "Complete") {
                    status = "Completo";
                    currentColor = "success";
                }
                return (
                    <SoftBadge color={currentColor}  size="md"  variant="contained" badgeContent={status}/>
                )
            }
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
                    <Tooltip title="Detalles" >
                        <SoftButton variant="contained" color="info" iconOnly size="small" component={Link} href={`/Campanas/Detalles/${cell.row.original.id}`}>
                            <VisibilityIcon/>
                        </SoftButton>
                    </Tooltip>
                </SoftBox>
            )
        }
    ];
    const pagination = (filter: string, page: number, size: number, sort: SortingState)=>{
        let sorting ='';
        if(sort.length>0)
            sorting=`{${sort[0].id}:${sort[0].desc===true?"-1":"1"}}`;
        else 
            sorting=`{}`;
        Fetch({url: `/api/Campaign/Paginate?size=${size}&page=${page}&search=${filter}&sort=${sorting}`}).then(async (response)=>{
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
        pagination(filter, page, size, sort); 
    },[filter, page,  size, sort]);
    return (
        <SoftBox pt={3} pb={3}>
            <Toaster richColors  />
            <SoftBox mb={3}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Campañas</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text">Lista de compañas</SoftTypography>
                        </SoftBox>
                        <SoftButton color={sidenavColor} variant="contained" size={"small"} component={Link} href={`/Campanas/Nuevo`}>Nuevo Campaña</SoftButton>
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
    );
};
export default Page;    
