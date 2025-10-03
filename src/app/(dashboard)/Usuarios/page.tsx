'use client'
import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { ColumnDef, SortingState } from "@tanstack/react-table";
import Swal from "sweetalert2";

import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import Badge from '@mui/material/Badge';

import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import SoftBox from "@/components/SoftBox";
import { Paginate, User } from "@/models";
import { ReactTable } from "@/components/reactTable";
import SoftAvatar from "@/components/SoftAvatar";
import SoftBadge from "@/components/SoftBadge";
//Icons 
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RestoreFromTrashIcon from '@mui/icons-material/RestoreFromTrash';
import PersonOffIcon from '@mui/icons-material/PersonOff';

import useSoftUIStore from "@/store/softUIStore";
import useSignalRStore from "@/store/signalRStore";
import Fetch from "@/tools/fetch";
import SoftDotBadge from "@/components/SoftAvatar/SoftDotBadge";
import Grow from "@mui/material/Grow";
import useText from "@/tools/useText";
import { CardContent } from "@mui/material";
const UserPage = () => {
    const { sidenavColor } = useSoftUIStore();
    const { connection, users } = useSignalRStore();
    const { dateFormat, phoneFormat, setText } = useText();
    const [page, setPage] = useState<number>(1);
    const [size, setSize] = useState<number>(10);
    const [sort, setSort] = useState<SortingState>([{ id: 'name', desc: false }]);
    const [filter, setFilter] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [tableInfo, setTableInfo] = useState<Paginate<User>>({
        register: [],
        total: 0,
        start: 0,
        end: 0,
        pages: 0,
        page: 1
    });

    const columns: ColumnDef<User>[] = [
        {
            accessorKey: 'name',
            header: 'Usuario',
            cell: (cell) => (
                <SoftBox display="flex">
                    {
                        users.find((u) => u.user.username === cell.row.original.username) ?
                            <SoftDotBadge
                                overlap="circular"
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                variant="dot"
                            >
                                <SoftAvatar bgColor={cell.row.original.bgColor} color={(cell.row.original.bgColor == "light" || cell.row.original.bgColor == "transparent") ? "dark" : undefined}>{`${cell.row.original.name[0]}${cell.row.original.lastName == "" ? cell.row.original.lastName[0] : ""}`}</SoftAvatar>
                            </SoftDotBadge>
                            :
                            <SoftAvatar bgColor={cell.row.original.bgColor} color={(cell.row.original.bgColor == "light" || cell.row.original.bgColor == "transparent") ? "dark" : undefined}>{`${cell.row.original.name[0]}${cell.row.original.lastName != "" ? cell.row.original.lastName[0] : ""}`}</SoftAvatar>
                    }
                    <SoftBox ml={2} display="flex" flexDirection="column">
                        <SoftTypography variant="caption" fontWeight="bold">{cell.row.original.name}, {cell.row.original.lastName}</SoftTypography>
                        <SoftTypography variant="caption" color="secondary">{cell.row.original.username}</SoftTypography>
                    </SoftBox>
                </SoftBox>
            )
        },
        {
            accessorKey: 'number',
            header: 'Teléfono',
            cell: (cell) => {
                const dial = cell.row.original.dial == "" || cell.row.original.dial == null ? "" : `+${cell.row.original.dial}`;
                setText(cell.row.original.number != null ? `${dial}${cell.row.original.number}` : '');
                const { format, country } = phoneFormat();
                return (
                    <SoftBox display="flex">
                        <SoftTypography variant="caption" color="secondary">{format}</SoftTypography>
                    </SoftBox>
                );
            }
        },
        {
            accessorKey: 'workstation',
            header: 'Puesto',
            cell: (cell) => (
                <SoftBox display="flex" flexDirection="column">
                    <SoftTypography variant="caption" fontWeight="bold">{cell.row.original.workstation}</SoftTypography>
                    <SoftTypography variant="caption" color="secondary">{cell.row.original.role?.name}</SoftTypography>
                </SoftBox>
            )
        },
        {
            id: 'status',
            accessorKey: 'estatus',
            header: () => <SoftBox display="flex" alignItems="center" justifyContent="center" >Estatus</SoftBox>,
            cell: (cell) => (
                <SoftBox display="flex" alignItems="center" justifyContent="center" >
                    <SoftBadge color={cell.row.original.active ? "success" : "error"} size="md" variant="contained" badgeContent={cell.row.original.active ? "activado" : "desactivado"} />
                </SoftBox>
            )
        },
        {
            id: 'actions',
            header: () => <SoftBox display="flex" alignItems="center" justifyContent="end" >Acciones</SoftBox>,
            enableSorting: false,
            cell: (cell) => (
                <SoftBox display="flex" alignItems="center" justifyContent="end" >
                    <Tooltip title="Editar" >
                        <SoftButton variant="contained" color="info" iconOnly size="small" component={Link} href={`/Usuarios/Editar/${cell.row.original.username}`}>
                            <EditIcon />
                        </SoftButton>
                    </Tooltip>&nbsp;
                    {
                        cell.row.original.active ?
                            <Tooltip title="Desactivar">
                                <SoftButton variant="contained" color="warning" iconOnly size="small" onClick={() => handleDesactive(cell.row.original.id)}>
                                    <PersonOffIcon />
                                </SoftButton>
                            </Tooltip>
                            :
                            <Tooltip title="Restaurar">
                                <SoftButton variant="contained" color="success" iconOnly size="small" onClick={() => handleActive(cell.row.original.id)}>
                                    <RestoreFromTrashIcon />
                                </SoftButton>
                            </Tooltip>
                    }
                    &nbsp;
                    <Tooltip title="Eliminar">
                        <SoftButton variant="gradient" color="error" iconOnly size="small" onClick={() => handleDelete(cell.row.original.id)}>
                            <DeleteIcon />
                        </SoftButton>
                    </Tooltip>
                </SoftBox>
            )
        }
    ];
    const handleDelete = (id: string) => {
        const newSwal = Swal.mixin({
            customClass: {
                confirmButton: "button button-success",
                cancelButton: "button button-error",
            },
            buttonsStyling: false,
        });
        newSwal.fire({
            title: "¿Estás seguro?",
            text: "El usuario y todos sus clientes serán eliminados permanentemente. Esta acción no se puede deshacer.",
            showCancelButton: true,
            confirmButtonText: "Si, Elimínelo",
            cancelButtonText: "No, Cancelar",
            reverseButtons: true,
            showLoaderOnConfirm: true,
            allowOutsideClick: () => !Swal.isLoading(),
            preConfirm: (arg) => {
                newSwal.showLoading();
                try {
                    return Fetch({ url: `/api/Users/Delete`, method: "POST", body: JSON.stringify({ id: id }) });
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                if (!result.value!.ok) {
                    const message = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                let info: any = null;
                try { info = await result.value!.json(); } catch {}
                const deletedClients = info?.deletedClients ?? 0;
                const deletedFiles = info?.deletedFiles ?? 0;
                const details = `Usuario eliminado. Clientes eliminados: ${deletedClients}. Archivos eliminados: ${deletedFiles}.`;
                newSwal.fire("Eliminado!", details, "success");
                const sorting = `{${sort[0].id}:${sort[0].desc === true ? "-1" : "1"}}`;
                pagination(filter, page, size, sorting);
            }
        })
    }
    const handleDesactive = (id: string) => {
        const newSwal = Swal.mixin({
            customClass: {
                confirmButton: "button button-success",
                cancelButton: "button button-error",
            },
            buttonsStyling: false,
        });
        newSwal.fire({
            title: "¿Estás seguro?",
            text: "¡El usuario no podrá iniciar sesión!",
            showCancelButton: true,
            confirmButtonText: "Si, Desactivarlo",
            cancelButtonText: "No, Cancelar",
            reverseButtons: true,
            showLoaderOnConfirm: true,
            allowOutsideClick: () => !Swal.isLoading(),
            preConfirm: (arg) => {
                newSwal.showLoading();
                try {
                    return Fetch({ url: `/api/Users/Disabled`, method: "POST", body: JSON.stringify({ id: id }) });
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                if (!result.value!.ok) {
                    const message = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                newSwal.fire("Desactivado!", "El usuario ha sido desactivado", "success");
                const sorting = `{${sort[0].id}:${sort[0].desc === true ? "-1" : "1"}}`;
                pagination(filter, page, size, sorting);
            }
        })
    }
    const handleActive = (id: string) => {
        const newSwal = Swal.mixin({
            customClass: {
                confirmButton: "button button-success",
                cancelButton: "button button-error",
            },
            buttonsStyling: false,
        });
        newSwal.fire({
            title: "¿Estás seguro?",
            text: "¡El usuario podrá iniciar sesión!",
            showCancelButton: true,
            confirmButtonText: "Si, Activarlo",
            cancelButtonText: "No, Cancelar",
            reverseButtons: true,
            showLoaderOnConfirm: true,
            allowOutsideClick: () => !Swal.isLoading(),
            preConfirm: (arg) => {
                newSwal.showLoading();
                try {
                    return Fetch({ url: `/api/Users/Active`, method: "POST", body: JSON.stringify({ id: id }) });
                }
                catch (e) {
                    Swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then(async (result) => {
            console.log(result);
            if (result.isConfirmed) {
                if (!result.value!.ok) {
                    const message = await result.value!.text();
                    newSwal.fire("Hubo un error!", message, "error");
                    return;
                }
                newSwal.fire("Activado!", "El usuario ha sido activado", "success");
                const sorting = `{${sort[0].id}:${sort[0].desc === true ? "-1" : "1"}}`;
                pagination(filter, page, size, sorting);
            }
        })
    }
    const pagination = (filter: string, page: number, size: number, sort: string) => {
        Fetch({ url: `/api/Users/Paginate?size=${size}&page=${page}&search=${filter}&sort=${sort}` }).then(async (response) => {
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

    useEffect(() => {
        let sorting = '';
        if (sort.length > 0)
            sorting = `{${sort[0].id}:${sort[0].desc === true ? "-1" : "1"}}`;
        else
            sorting = `{}`;
        setLoading(true);
        pagination(filter, page, size, sorting);
    
    }, [filter, page, size, sort]);
    useEffect(() => {
        //connection!.invoke("UserConnected");
    }, [ ]);

    return (
        <SoftBox pt={3} pb={3}>
            {
                users.length > 0 && (
                    <SoftBox mb={3}>
                        <Grow in>
                            <Card>
                                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                                    <SoftBox>
                                        <SoftTypography variant="h5" fontWeight="bold">Usuarios conectados</SoftTypography>
                                        <SoftTypography variant="button" fontWeight="regular" color="text">Lista de usuarios conectados.</SoftTypography>
                                    </SoftBox>
                                </SoftBox>
                                <CardContent>
                                    <SoftBox display="flex">
                                        {
                                            users.map((user, key) => (
                                                <Tooltip title={`${user.user.name}, ${user.user.lastName}`} key={user.user.id}>
                                                    <SoftDotBadge
                                                        overlap="circular"
                                                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                                        variant="dot"
                                                    >
                                                        <SoftAvatar bgColor={user.user.bgColor} color={(user.user.bgColor == "light" || user.user.bgColor == "transparent") ? "dark" : undefined}>{`${user.user.name[0]}${user.user.lastName != "" ? user.user.lastName[0] : ""}`}</SoftAvatar>
                                                    </SoftDotBadge>
                                                </Tooltip>
                                            ))
                                        }
                                    </SoftBox>
                                </CardContent>

                            </Card>
                        </Grow>
                    </SoftBox>
                )
            }
            <SoftBox mb={3}>
                <Grow in>
                    <Card>
                        <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                            <SoftBox>
                                <SoftTypography variant="h5" fontWeight="bold">Usuarios</SoftTypography>
                                <SoftTypography variant="button" fontWeight="regular" color="text">Lista de usuarios que tienen acceso al sitio web.</SoftTypography>
                            </SoftBox>
                            <SoftButton color={sidenavColor} variant="contained" size={"small"} component={Link} href="/Usuarios/Nuevo">Nuevo Usuario</SoftButton>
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
                </Grow>
            </SoftBox>
        </SoftBox>
    )
}
export default UserPage;
