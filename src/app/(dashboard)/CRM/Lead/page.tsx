"use client";
import Link from "next/link";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import { ReactTable } from "@/components/reactTable";
import { Paginate, Lead } from "@/models";
import useSoftUIStore from "@/store/softUIStore";
import useText from "@/tools/useText";
import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import { ColumnDef, SortingState } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
//icons
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RestoreFromTrashIcon from "@mui/icons-material/RestoreFromTrash";
import NoEncryptionIcon from "@mui/icons-material/NoEncryption";
import SendIcon from "@mui/icons-material/Send";

import Fetch from "@/tools/fetch";
import SoftBadge from "@/components/SoftBadge";
import Swal from "sweetalert2";
import useAuthStore from "@/store/authStore";
const Page = () => {
	const { user } = useAuthStore();
	const { dateFormat, phoneFormat, setText } = useText();
	const { sidenavColor } = useSoftUIStore();
	const [page, setPage] = useState<number>(1);
	const [size, setSize] = useState<number>(10);
	const [sort, setSort] = useState<SortingState>([
		{ id: "creation_on", desc: true },
	]);
	const [filter, setFilter] = useState<string>("");
	const [loading, setLoading] = useState<boolean>(true);
	const [tableInfo, setTableInfo] = useState<Paginate<Lead>>({
		register: [],
		total: 0,
		start: 0,
		end: 0,
		pages: 0,
		page: 1,
	});
	const newSwal = Swal.mixin({
		customClass: {
			confirmButton: "button button-success",
			cancelButton: "button button-error",
		},
		buttonsStyling: false,
	});
	const leadTypes = (type: String) => {
		let colorType:
			| "primary"
			| "secondary"
			| "info"
			| "success"
			| "warning"
			| "error"
			| "light"
			| "dark" = "success";
		if (type == "broadwayLaw") {
			colorType = "success";
		}
		if (type == "docketLaunch") {
			colorType = "info";
		}
		if (type == "sweetJames") {
			colorType = "primary";
		}
		if (type == "swansonLaw") {
			colorType = "warning";
		}
		if (type == "oracleLaw") {
			colorType = "dark";
		}
		if (type == "10xLaw") {
			colorType = "dark";
		}
		if (type == "cmpLawGroup") {
			colorType = "info";
		}
		return (
			<SoftBox display="flex" alignItems="center" justifyContent="center">
				<SoftBadge
					color={colorType}
					size="md"
					variant="contained"
					badgeContent={type}
				/>
			</SoftBox>
		);
	};

	const x10Law = (lead: Lead) => {
		Fetch({
			url: `/api/Lead/10xLaw`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Docket Launch
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};

	const docketLaunch = (lead: Lead) => {
		Fetch({
			url: `/api/Lead/DocketLaunch`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Docket Launch
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};

	const cmpLawGroup = (lead: Lead) => {
		Fetch({
			url: `/api/Lead/CmpLawGroup`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Docket Launch
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};

	const broadwayLaw = (lead: Lead) => {
		Fetch({
			url: `/api/Lead/BroadwayLaw-Leaddocket`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Sweet James
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const sweetJames = (lead: Lead) => {
		console.log(lead);
		Fetch({
			url: `/api/Lead/SweetJames`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				//const res = await response.json();
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Sweet James
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const swansonLaw = (lead: Lead) => {
		console.log(lead);
		Fetch({
			url: `/api/Lead/SwansonLaw`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				//const res = await response.json();
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Sweet James
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const oracleLaw = (lead: Lead) => {
		console.log(lead);
		Fetch({
			url: `/api/Lead/OracleLaw`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				//const res = await response.json();
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Oracle Law
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const larryHParker = (lead: Lead) => {
		console.log(lead);
		Fetch({
			url: `/api/Lead/LarryHParker`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				//const res = await response.json();
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a Larry H Parker
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const EMB = (lead: Lead) => {
		console.log(lead);
		Fetch({
			url: `/api/Lead/EMB`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				//const res = await response.json();
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a EMB
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const wilshireLawFirm = (lead: Lead) => {
		console.log(lead);
		Fetch({
			url: `/api/Lead/WilshireLawFirm`,
			method: "POST",
			body: JSON.stringify({ id: lead.id }),
		}).then(async (response) => {
			if (response.ok) {
				//const res = await response.json();
				toast.success(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Listo
						</SoftTypography>
						<SoftTypography variant="caption">
							Se ha enviado correctamente
						</SoftTypography>
					</SoftBox>,
				);
				pagination(filter, page, size, sort);
			} else {
				toast.error(
					<SoftBox p={1} display="flex" flexDirection="column">
						<SoftTypography fontWeight="bold" variant="caption">
							Error
						</SoftTypography>
						<SoftTypography variant="caption">
							Hubo un error al enviar a EMB
						</SoftTypography>
					</SoftBox>,
				);
			}
		});
	};
	const buttonDocketLaunch = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "docketLaunch" &&
			user?.role!.permissions.includes("DocketLaunch")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="success"
						size="small"
						onClick={() => docketLaunch(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};

	const buttonBroadway = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "broadwayLaw" &&
			user?.role!.permissions.includes("BroadwayLaw")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="success"
						size="small"
						onClick={() => broadwayLaw(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};

	const buttonSweetJames = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "sweetJames" &&
			user?.role!.permissions.includes("SweetJames")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="primary"
						size="small"
						onClick={() => sweetJames(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};

	const buttonSwansonLaw = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "swansonLaw" &&
			user?.role!.permissions.includes("SwansonLaw")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="warning"
						size="small"
						onClick={() => swansonLaw(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};
	const buttonOracleLaw = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "oracleLaw" &&
			user?.role!.permissions.includes("OracleLaw")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="secondary"
						size="small"
						onClick={() => oracleLaw(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};
	const buttonLarryHParker = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "larryHParker" &&
			user?.role!.permissions.includes("LarryHParker")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="secondary"
						size="small"
						onClick={() => larryHParker(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};
	const buttonWilshireLawFirm = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "wilshireLawFirm" &&
			user?.role!.permissions.includes("WilshireLawFirm")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="info"
						size="small"
						onClick={() => wilshireLawFirm(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};
	const buttonEMB = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "emb" &&
			user?.role!.permissions.includes("EMB")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="success"
						size="small"
						onClick={() => EMB(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};

	const button10xLaw = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "10xLaw" &&
			user?.role!.permissions.includes("10XLaw")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="success"
						size="small"
						onClick={() => x10Law(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};

	const buttonCmpLawGroup = (lead: Lead) => {
		if (
			lead.send === false &&
			lead.type === "cmpLawGroup" &&
			user?.role!.permissions.includes("CmpLawGroup")
		) {
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="success"
						size="small"
						onClick={() => cmpLawGroup(lead)}
						iconOnly
					>
						<SendIcon />
					</SoftButton>
				</Tooltip>
			);
		}
		return null;
	};

	const buttonEditDetails = (lead: Lead) => {
		if (lead.send == true) {
			let url = "";
			if (lead.type == "sweetJames") {
				url = `/CRM/Lead/Detalles/SweetJames/${lead.id}`;
			}
			if (lead.type == "broadwayLaw") {
				url = `/CRM/Lead/Detalles/BroadwayLaw/${lead.id}`;
			}
			if (lead.type == "docketLaunch") {
				url = `/CRM/Lead/Detalles/DocketLaunch/${lead.id}`;
			}
			if (lead.type == "swansonLaw") {
				url = `/CRM/Lead/Detalles/SwansonLaw/${lead.id}`;
			}
			if (lead.type == "larryHParker") {
				url = `/CRM/Lead/Detalles/LarryHParker/${lead.id}`;
			}
			if (lead.type == "emb") {
				url = `/CRM/Lead/Detalles/EMB/${lead.id}`;
			}
			if (lead.type == "wilshireLawFirm") {
				url = `/CRM/Lead/Detalles/WilshireLawFirm/${lead.id}`;
			}
			if (lead.type == "10xLaw") {
				url = `/CRM/Lead/Detalles/10XLaw/${lead.id}`;
			}
			if (lead.type == "cmpLawGroup") {
				url = `/CRM/Lead/Detalles/CmpLawGroup/${lead.id}`;
			}
			return (
				<Tooltip title="Detalles">
					<SoftButton
						variant="contained"
						color="dark"
						iconOnly
						size="small"
						component={Link}
						href={url}
					>
						<VisibilityIcon />
					</SoftButton>
				</Tooltip>
			);
		} else {
			let url = "";
			if (lead.type == "sweetJames") {
				url = `/CRM/Lead/Editar/SweetJames/${lead.id}`;
			}
			if (lead.type == "broadwayLaw") {
				url = `/CRM/Lead/Editar/BroadwayLaw/${lead.id}`;
			}
			if (lead.type == "docketLaunch") {
				url = `/CRM/Lead/Editar/DocketLaunch/${lead.id}`;
			}
			if (lead.type == "swansonLaw") {
				url = `/CRM/Lead/Editar/SwansonLaw/${lead.id}`;
			}
			if (lead.type == "oracleLaw") {
				url = `/CRM/Lead/Editar/OracleLaw/${lead.id}`;
			}
			if (lead.type == "larryHParker") {
				url = `/CRM/Lead/Editar/LarryHParker/${lead.id}`;
			}
			if (lead.type == "emb") {
				url = `/CRM/Lead/Editar/EMB/${lead.id}`;
			}
			if (lead.type == "wilshireLawFirm") {
				url = `/CRM/Lead/Editar/WilshireLawFirm/${lead.id}`;
			}
			if (lead.type == "10xLaw") {
				url = `/CRM/Lead/Editar/10XLaw/${lead.id}`;
			}
			if (lead.type == "cmpLawGroup") {
				url = `/CRM/Lead/Editar/CmpLawGroup/${lead.id}`;
			}
			return (
				<Tooltip title="Editar">
					<SoftButton
						variant="contained"
						color="info"
						iconOnly
						size="small"
						component={Link}
						href={url}
					>
						<EditIcon />
					</SoftButton>
				</Tooltip>
			);
		}
	};
	const columns: ColumnDef<Lead>[] = [
		{
			accessorKey: "operatorName",
			header: "Operador",
		},
		{
			accessorKey: "first",
			header: "Nombre",
		},
		{
			accessorKey: "phone",
			header: "Numero de teléfono",
			cell: (cell) => {
				setText(cell.row.original.phone);
				const { format } = phoneFormat();
				return (
					<SoftTypography variant="caption" color="secondary">
						{format}
					</SoftTypography>
				);
			},
		},
		{
			id: "type",
			accessorKey: "type",
			header: () => (
				<SoftBox display="flex" alignItems="center" justifyContent="center">
					Tipo
				</SoftBox>
			),
			cell: (cell) => leadTypes(cell.row.original.type),
		},
		{
			id: "creation_on",
			accessorKey: "creation_on",
			header: "Fecha de Creación",
			cell: (cell) => (
				<SoftTypography variant="caption" color="secondary">
					{dateFormat(cell.row.original.creationOn.toString())}
				</SoftTypography>
			),
		},
		{
			id: "actions",
			header: () => (
				<SoftBox display="flex" alignItems="center" justifyContent="end">
					Acciones
				</SoftBox>
			),
			enableSorting: false,
			cell: (cell) => (
				<SoftBox display="flex" alignItems="center" justifyContent="end">
					{buttonEditDetails(cell.row.original)}
					{
						<>
							&nbsp;
							{buttonBroadway(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonSweetJames(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonDocketLaunch(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonSwansonLaw(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonOracleLaw(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonLarryHParker(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonEMB(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonWilshireLawFirm(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{button10xLaw(cell.row.original)}
						</>
					}
					{
						<>
							&nbsp;
							{buttonCmpLawGroup(cell.row.original)}
						</>
					}
				</SoftBox>
			),
		},
	];
	const pagination = (
		filter: string,
		page: number,
		size: number,
		sort: SortingState,
	) => {
		let sorting = "";
		if (sort.length > 0)
			sorting = `{${sort[0].id}:${sort[0].desc === true ? "-1" : "1"}}`;
		else sorting = `{}`;
		Fetch({
			url: `/api/Lead/Paginate?size=${size}&page=${page}&search=${filter}&sort=${sorting}`,
		})
			.then(async (response) => {
				if (response.ok) {
					const res = await response.json();
					setTableInfo({
						register: res.register,
						total: res.total,
						start: res.start,
						end: res.end,
						pages: res.pages,
						page: res.page,
					});
					setPage(res.page);
				}
			})
			.catch((error) => {
				console.error(error);
			})
			.finally(() => {
				setLoading(false);
			});
	};
	const handleDelete = (id: string) => {
		newSwal
			.fire({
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
						return Fetch({
							url: `/api/Roles/Delete`,
							body: JSON.stringify({ id: id }),
							method: "POST",
						});
					} catch (e) {
						Swal.showValidationMessage(`Ocurrió un error: ${e}`);
					}
				},
			})
			.then(async (result) => {
				if (result.isConfirmed) {
					if (!result.value?.ok) {
						const message = await result.value!.text();
						newSwal.fire("Hubo un error!", message, "error");
						return;
					}
					pagination(filter, page, size, sort);
					newSwal.fire("Eliminado!", "El Rol ha sido eliminado", "success");
				}
			});
	};
	const handleDesactive = (id: string) => {
		newSwal
			.fire({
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
						return Fetch({
							url: `/api/Roles/Disabled`,
							method: "POST",
							body: JSON.stringify({ id: id }),
						});
					} catch (e) {
						Swal.showValidationMessage(`Ocurrió un error: ${e}`);
					}
				},
			})
			.then(async (result) => {
				if (result.isConfirmed) {
					if (!result.value?.ok) {
						const message = await result.value!.text();
						newSwal.fire("Hubo un error!", message, "error");
						return;
					}
					newSwal.fire("Desactivado!", "El Rol ha sido desactivado", "success");
					pagination(filter, page, size, sort);
				}
			});
	};
	const handleActive = (id: string) => {
		newSwal
			.fire({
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
						return Fetch({
							url: `/api/Roles/Active`,
							method: "POST",
							body: JSON.stringify({ id: id }),
						});
					} catch (e) {
						Swal.showValidationMessage(`Ocurrió un error: ${e}`);
					}
				},
			})
			.then(async (result) => {
				console.log(result);
				if (result.isConfirmed) {
					if (!result.value?.ok) {
						const message: string = await result.value!.text();
						newSwal.fire("Hubo un error!", message, "error");
						return;
					} else {
						newSwal.fire(
							"Activado!",
							"El teléfono ha sido Activado",
							"success",
						);
						pagination(filter, page, size, sort);
					}
				}
			});
	};
	useEffect(() => {
		pagination(filter, page, size, sort);
	}, [filter, page, size, sort]);
	return (
		<SoftBox pt={3} pb={3}>
			<Toaster richColors />
			<SoftBox mb={3}>
				<Card>
					<SoftBox
						p={3}
						lineHeight={1}
						display="flex"
						justifyContent="space-between"
						alignItems="center"
					>
						<SoftBox>
							<SoftTypography variant="h5" fontWeight="bold">
								Forma Lead
							</SoftTypography>
							<SoftTypography
								variant="button"
								fontWeight="regular"
								color="text"
							>
								Lista de formas Lead
							</SoftTypography>
						</SoftBox>
						<SoftButton
							color={sidenavColor}
							variant="contained"
							size={"small"}
							component={Link}
							href={`/CRM/Lead/Nuevo`}
						>
							Nueva Forma
						</SoftButton>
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
