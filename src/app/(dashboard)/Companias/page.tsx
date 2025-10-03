'use client';
import { ReactTable } from "@/components/reactTable";
import Link from "next/link";
//SoftUI Components
import SoftAvatar from "@/components/SoftAvatar";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import { Company, Paginate } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import { ColumnDef, SortingState } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";
//Icons 
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DomainDisabledIcon from '@mui/icons-material/DomainDisabled';
import RestoreFromTrashIcon from '@mui/icons-material/RestoreFromTrash';

import Fetch from "@/tools/fetch";
import Swal from "sweetalert2";
import SoftBadge from "@/components/SoftBadge";
import { Grow } from "@mui/material";
const Page = () => {

  const { sidenavColor } = useSoftUIStore();
  const [page, setPage] = useState<number>(1);
  const [size, setSize] = useState<number>(10);
  const [sort, setSort] = useState<SortingState>([{ id: 'name', desc: false }]);
  const [filter, setFilter] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [tableInfo, setTableInfo] = useState<Paginate<Company>>({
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
  const columns: ColumnDef<Company>[] = [
    {
      accessorKey: 'logo',
      header: 'Logo',
      enableSorting: false,
      cell: (cell) => (
        <SoftBox display="flex" alignItems="center">
          {
            cell.row.original.logo!=null && (
              <SoftAvatar
                src={`${process.env.NEXT_PUBLIC_API_URL}/Companies/${cell.row.original.id}/logo/${cell.row.original.logo}`}
                variant="square"
              />
            )
          }
        </SoftBox>
      )
    },
    {
      accessorKey: 'name',
      header: 'Nombre',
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
      id: 'creation_on',
      accessorKey: 'creation_on',
      header: 'Fecha de Creación',
      cell: (cell) => (
        <SoftTypography variant="h6" color="secondary">{(cell.row.original.creationOn.toString())}</SoftTypography>
      )
    },
    {
      id: 'actions',
      header: () => <SoftBox display="flex" alignItems="center" justifyContent="end" >Acciones</SoftBox>,
      enableSorting: false,
      cell: (cell) => (
        <SoftBox display="flex" alignItems="center" justifyContent="end" >
          <Tooltip title="Editar">
            <SoftButton variant="contained" color="info" iconOnly size="small" component={Link} href={`/Companias/Editar/${cell.row.original.id}`}>
              <EditIcon />
            </SoftButton>
          </Tooltip>&nbsp;
          {
            cell.row.original.active ?
              <Tooltip title="Desactivar">
                <SoftButton variant="contained" color="warning" iconOnly size="small" onClick={() => { handleDesactive(cell.row.original.id) }}>
                  <DomainDisabledIcon />
                </SoftButton>
              </Tooltip>
              :
              <Tooltip title="Restaurar">
                <SoftButton variant="contained" color="success" iconOnly size="small" onClick={() => { handleActive(cell.row.original.id) }}>
                  <RestoreFromTrashIcon />
                </SoftButton>
              </Tooltip>
          }
          &nbsp;
          <Tooltip title="Eliminar">
            <SoftButton variant="contained" color="error" iconOnly size="small" onClick={() => handleDelete(cell.row.original.id)}>
              <DeleteIcon />
            </SoftButton>
          </Tooltip>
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
    Fetch({ url: `/api/Companies/Paginate?size=${size}&page=${page}&search=${filter}&sort=${sorting}` }).then(async (response) => {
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
          return Fetch({ url: `/api/Companies/Delete`, body: JSON.stringify({ id: id }), method: 'POST' });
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
        pagination(filter, page, size, sort);
        newSwal.fire("Eliminado!", "La compañía ha sido eliminada", "success")
      }
    });
  }
  const handleDesactive = (id: string) => {
    newSwal.fire({
      title: "¿Estás seguro?",
      text: "¡La compañía sera desactivada!",
      showCancelButton: true,
      confirmButtonText: "Si, Desactivarlo",
      cancelButtonText: "No, Cancelar",
      reverseButtons: true,
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: (arg) => {
        newSwal.showLoading();
        try {
          return Fetch({ url: `/api/Companies/Disabled`, method: "POST", body: JSON.stringify({ id: id }) });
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
        newSwal.fire("Desactivado!", "La compañía ha sido desactivado", "success");
        pagination(filter, page, size, sort);
      }
    })
  }
  const handleActive = (id: string) => {
    newSwal.fire({
      title: "¿Estás seguro?",
      text: "¡La compañía sera activada!",
      showCancelButton: true,
      confirmButtonText: "Si, Activarlo",
      cancelButtonText: "No, Cancelar",
      reverseButtons: true,
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: (arg) => {
        newSwal.showLoading();
        try {
          return Fetch({ url: `/api/Companies/Active`, method: "POST", body: JSON.stringify({ id: id }) });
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
        newSwal.fire("Activado!", "La compañía ha sido Activada", "success");
        pagination(filter, page, size, sort);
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
        <Grow in>
        <Card>
          <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
            <SoftBox>
              <SoftTypography variant="h5" fontWeight="bold">Compañias</SoftTypography>
              <SoftTypography variant="button" fontWeight="regular" color="text">Todas las Compañias disponibles</SoftTypography>
            </SoftBox>
            <SoftButton color={sidenavColor} variant="contained" size={"small"} component={Link} href="/Companias/Nueva">Nueva compañía</SoftButton>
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
export default Page;
