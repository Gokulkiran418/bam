'use client';
import Link from 'next/link';
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import { ReactTable } from "@/components/reactTable";
import { Paginate, WC } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import useText from "@/tools/useText";
import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import { ColumnDef, SortingState } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";
//icons
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RestoreFromTrashIcon from '@mui/icons-material/RestoreFromTrash';
import NoEncryptionIcon from '@mui/icons-material/NoEncryption';

import Fetch from "@/tools/fetch";
import SoftBadge from "@/components/SoftBadge";
import Swal from 'sweetalert2';
import {Prospectus} from "@/models/Prospectus";
const Page = () => {
    const { dateFormat, phoneFormat, setText } = useText();
    const { sidenavColor } = useSoftUIStore();
    const [page, setPage] = useState<number>(1);
    const [size, setSize] = useState<number>(10);
    const [sort, setSort] = useState<SortingState>([{ id: 'creation_on', desc: true }]);
    const [filter, setFilter] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [tableInfo, setTableInfo] = useState<Paginate<Prospectus>>({
        register: [],
        total: 0,
        start: 0,
        end: 0,
        pages: 0,
        page: 1
    });
    const newSwal = Swal.mixin({
        customClass: {
            confirmButton: "button button-success",
            cancelButton: "button button-error",
        },
        buttonsStyling: false,
    });
    const columns: ColumnDef<Prospectus>[] = [
        {
            accessorKey: 'name',
            header: 'Nombre'
        },
        {
            accessorKey: 'phone',
            header: 'Numero de teléfono',
            cell: (cell) => {
                setText(cell.row.original.phone);
                const { format } = phoneFormat();
                return (
                    <SoftTypography variant="caption" color="secondary">{format}</SoftTypography>
                )
            }
        },
        {
            accessorKey: 'area',
            header: 'Area'
        },
        {
            id: 'status',
            accessorKey: 'status',
            header: () => <SoftBox display="flex" alignItems="center" justifyContent="center" >Estatus Operador</SoftBox>,
            cell: (cell) => {
                if(cell.row.original.status=="Transferido"){
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"success"} size="md" variant="contained" badgeContent={"Transferido"} />
                        </SoftBox>
                    );
                }
                else if(cell.row.original.status=="No Molestar"){
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"error"} size="md" variant="contained" badgeContent={"No Molestar"} />
                        </SoftBox>
                    );
                }
                else {
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"warning"} size="md" variant="contained" badgeContent={"Pendiente"} />
                        </SoftBox>
                    );
                }
            }
        },
        {
            id: 'statusQA',
            accessorKey: 'statusQA',
            header: () => <SoftBox display="flex" alignItems="center" justifyContent="center" >Estatus Calificador</SoftBox>,
            cell: (cell) => {
                if(cell.row.original.statusQA=="Aceptado"){
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"success"} size="md" variant="contained" badgeContent={"Aceptado"} />
                        </SoftBox>
                    );
                }
                else if(cell.row.original.statusQA=="Rechazado"){
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"error"} size="md" variant="contained" badgeContent={"Rechazado"} />
                        </SoftBox>
                    );
                }
                else if (cell.row.original.statusQA == "Pendiente") {
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"warning"} size="md" variant="contained" badgeContent={"Pendiente"} />
                        </SoftBox>
                    );
                }
                else {
                    return (
                        <SoftBox display="flex" alignItems="center" justifyContent="center" >
                            <SoftBadge color={"secondary"} size="md" variant="contained" badgeContent={"Sin estatus"} />
                        </SoftBox>
                    );
                }
            }
        },
        {
            accessorKey: 'operatorName',
            header: 'Operador'
        },
        {
            id: 'creation_on',
            accessorKey: 'creation_on',
            header: 'Fecha de Creación',
            cell: (cell) => (
                <SoftTypography variant="caption" color="secondary">{dateFormat(cell.row.original.creationOn.toString())}</SoftTypography>
            )
        },
        {
            id: 'actions',
            header: () => <SoftBox display="flex" alignItems="center" justifyContent="end" >Acciones</SoftBox>,
            enableSorting: false,
            cell: (cell) => (
                <SoftBox display="flex" alignItems="center" justifyContent="end" >
                    <Tooltip title="Editar" >
                        <SoftButton variant="contained" color="info" iconOnly size="small" component={Link} href={`/CRM/Prospectos/Editar/${cell.row.original.id}`}>
                            <EditIcon />
                        </SoftButton>
                    </Tooltip>&nbsp;

                </SoftBox>

            )
        }
    ];
    const pagination = (filter: string, page: number, size: number, sort: SortingState) => {
        let sorting = '';
        if (sort.length > 0)
            sorting = `{${sort[0].id}:${sort[0].desc === true ? "-1" : "1"}}`;
        else
            sorting = `{}`;
        Fetch({ url: `/api/Prospectuses/Paginate?size=${size}&page=${page}&search=${filter}&sort=${sorting}` }).then(async (response) => {
            if (response.ok) {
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
        }).catch((error) => {
            console.error(error);
        }).finally(() => {
            setLoading(false);
        });
    }
    const handleDelete = (id: string) => {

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
                    return Fetch({ url: `/api/Roles/Delete`, body: JSON.stringify({ id: id }), method: 'POST' });
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                if (!result.value?.ok) {
                    const message = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                pagination(filter, page, size, sort);
                newSwal.fire("Eliminado!", "El Rol ha sido eliminado", "success")
            }
        });
    }
    const handleDesactive = (id: string) => {
        newSwal.fire({
            title: "¿Estás seguro?",
            text: "¡El Rol sera desactivado!",
            showCancelButton: true,
            confirmButtonText: "Si, Desactivarlo",
            cancelButtonText: "No, Cancelar",
            reverseButtons: true,
            showLoaderOnConfirm: true,
            allowOutsideClick: () => !Swal.isLoading(),
            preConfirm: (arg) => {
                newSwal.showLoading();
                try {
                    return Fetch({ url: `/api/Roles/Disabled`, method: "POST", body: JSON.stringify({ id: id }) });
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                if (!result.value?.ok) {
                    const message = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                newSwal.fire("Desactivado!", "El Rol ha sido desactivado", "success");
                pagination(filter, page, size, sort);
            }
        })
    }
    const handleActive = (id: string) => {
        newSwal.fire({
            title: "¿Estás seguro?",
            text: "¡El Rol sera activado!",
            showCancelButton: true,
            confirmButtonText: "Si, Activarlo",
            cancelButtonText: "No, Cancelar",
            reverseButtons: true,
            showLoaderOnConfirm: true,
            allowOutsideClick: () => !Swal.isLoading(),
            preConfirm: (arg) => {
                newSwal.showLoading();
                try {
                    return Fetch({ url: `/api/Roles/Active`, method: "POST", body: JSON.stringify({ id: id }) });
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            console.log(result);
            if (result.isConfirmed) {
                if (!result.value?.ok) {
                    const message: string = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                else {
                    newSwal.fire("Activado!", "El teléfono ha sido Activado", "success");
                    pagination(filter, page, size, sort);
                }

            }
        })
    }
    useEffect(() => {
        pagination(filter, page, size, sort);
    }, [filter, page, size, sort]);
    return (
        <SoftBox pt={3} pb={3}>
            <Toaster richColors />
            <SoftBox mb={3}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Prospectos</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text">Lista de prospectos</SoftTypography>
                        </SoftBox>
                        <SoftButton color={sidenavColor} variant="contained" size={"small"} component={Link} href={`/CRM/Prospectos/Nuevo`}>Nuevo Prospecto</SoftButton>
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
                        setSize={setSize}
                        sorting={sort}
                        setPage={setPage}
                        setSort={setSort}
                        setFilter={setFilter}
                    />
                </Card>
            </SoftBox>
        </SoftBox>
    );
};
export default Page;
