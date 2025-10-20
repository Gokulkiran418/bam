"use client";
import React, {
	ChangeEvent,
	Dispatch,
	Fragment,
	SetStateAction,
	useEffect,
	useState,
} from "react";
//import Checkbox from '@/components/checkbox';
import {
	getCoreRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	getFilteredRowModel,
	useReactTable,
	flexRender,
	type ColumnDef,
	PaginationState,
	TableState,
	ColumnSort,
	type SortingState,
	Updater,
} from "@tanstack/react-table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import ChevronLeftTwoToneIcon from "@mui/icons-material/ChevronLeftTwoTone";
import ChevronRightTwoToneIcon from "@mui/icons-material/ChevronRightTwoTone";
import SoftBox from "../SoftBox";
import HeadCell from "./HeadCell";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import SoftSelect from "../SoftSelect";
import SoftTypography from "../SoftTypography";
import SoftInput from "../SoftInput";
import Skeleton from "@mui/material/Skeleton";
import SoftPagination from "../SoftPagination";

import useSoftUIStore from "@/store/softUIStore";
import { Debounce } from "../Debounce";
import { Pagination } from "@mui/material";
//import ResponsivePagination from 'react-responsive-pagination';
//import { IoMdMenu } from "react-icons/io";
//import { FaSort, FaSortDown, FaSortUp } from "react-icons/fa6";
//import {Debounce} from '@/components';
//import Dropdown from '../dropdown';
interface ReactTableProps<T> {
	columns: ColumnDef<T>[];
	data: T[];
	loading: boolean;
	pages: number;
	page: number;
	size: number;
	setPage: Dispatch<SetStateAction<number>>;
	setSize: Dispatch<SetStateAction<number>>;
	setSort: Dispatch<SetStateAction<SortingState>>; //filter:         string;
	setFilter: Dispatch<SetStateAction<string>>;
	start: number;
	end: number;
	total: number;
	sorting: SortingState;
}
export const ReactTable = <T extends object>({
	data,
	columns,
	loading,
	pages,
	page,
	size,
	setSize,
	setPage,
	setSort,
	setFilter,
	start,
	end,
	total,
	sorting,
}: ReactTableProps<T>) => {
	const { sidenavColor } = useSoftUIStore();
	const [columnVisibility, setColumnVisibility] = useState({});
	const tableData = React.useMemo(
		() => (loading ? Array(10).fill(columns) : data),
		[loading, columns, data],
	);
	const tableColumns = React.useMemo(
		() =>
			loading
				? columns.map((column) => ({
						...column,
						cell: () => (
							<Skeleton variant="rounded" width={"100%"} height={15} />
						),
					}))
				: columns,
		[loading, columns],
	);
	const { getHeaderGroups, getRowModel, getAllLeafColumns, getState } =
		useReactTable<T>({
			data: tableData,
			columns: tableColumns,
			getCoreRowModel: getCoreRowModel(),
			getPaginationRowModel: getPaginationRowModel(),
			getSortedRowModel: getSortedRowModel(),
			getFilteredRowModel: getFilteredRowModel(),
			enableGlobalFilter: true,
			state: {
				sorting: sorting,
				globalFilter: getFilteredRowModel(),
				pagination: {
					pageIndex: page - 1,
					pageSize: size,
				},
				columnVisibility: columnVisibility,
			},
			manualPagination: true,
			manualFiltering: true,
			pageCount: pages,
			onColumnVisibilityChange: setColumnVisibility,
			onSortingChange: setSort,
		});
	return (
		<div>
			<SoftBox
				display="flex"
				justifyContent="space-between"
				alignItems="center"
				p={3}
			>
				<SoftBox display="flex" alignItems="center">
					<SoftTypography variant="caption" color="secondary">
						Mostrar&nbsp;&nbsp;
					</SoftTypography>
					<SoftSelect
						size="small"
						value={{ value: size, label: size }}
						options={[10, 20, 30, 40, 50].map((pageSize) => ({
							value: pageSize,
							label: pageSize,
						}))}
						onChange={(e: { value: number; label: number }) => setSize(e.value)}
						placeholder="Seleccione una opción"
					/>
					<SoftTypography variant="caption" color="secondary">
						&nbsp;&nbsp;Registro(s)
					</SoftTypography>
				</SoftBox>
				<SoftBox width="12rem" ml="auto">
					<Debounce
						wait={1000}
						input={{
							placeholder: "Buscar...",
							onChange: (e: ChangeEvent<HTMLInputElement>) =>
								setFilter(e.target.value),
						}}
					/>
				</SoftBox>
			</SoftBox>
			<TableContainer
				sx={{
					maxWidth: '100%',
					overflowX: 'auto',
					'&::-webkit-scrollbar': {
						height: '8px',
					},
					'&::-webkit-scrollbar-thumb': {
						backgroundColor: (theme) =>
							theme.palette.mode === 'dark'
								? 'rgba(255,255,255,0.2)'
								: 'rgba(0,0,0,0.2)',
						borderRadius: '4px',
						'&:hover': {
							backgroundColor: (theme) =>
								theme.palette.mode === 'dark'
									? 'rgba(255,255,255,0.3)'
									: 'rgba(0,0,0,0.3)',
						},
					},
					'&::-webkit-scrollbar-track': {
						backgroundColor: (theme) =>
							theme.palette.mode === 'dark'
								? 'rgba(255,255,255,0.05)'
								: 'rgba(0,0,0,0.05)',
					},
				}}
			>
				<Table sx={{ minWidth: 'max-content' }}>
					<SoftBox component="thead">
						{getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<HeadCell
										key={header.id}
										sorted={
											header.column.getCanSort() == false
												? false
												: header.column.getIsSorted() == false
													? "none"
													: header.column.getIsSorted()
										}
										width={"auto"}
										onClick={header.column.getToggleSortingHandler()}
									>
										{header.isPlaceholder
											? null
											: flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)}
									</HeadCell>
								))}
							</TableRow>
						))}
					</SoftBox>
					<TableBody>
						{getRowModel().rows.map((row, index) => (
	                    <TableRow
	                            key={`row_${index}`}
	                            className="border-b"
	                            hover
	                            sx={{
	                                cursor: "pointer",
	                                transition: "background-color 0.2s ease, transform 0.05s ease",
	                                "&:hover": {
	                                    backgroundColor: (theme) =>
	                                        theme.palette.mode === "dark"
	                                            ? "rgba(255,255,255,0.06)"
	                                            : "rgba(0,0,0,0.04)",
	                                    transform: "scale(1.002)",
	                                },
	                            }}
	                        >
								{row.getVisibleCells().map((cell) => (
									<TableCell
										key={cell.id}
										className="min-w-[150px] border-white/0 py-3 pr-4 text-sm font-bold text-navy-700 dark:text-white"
									>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</TableCell>
								))}
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
			<SoftBox
				display="flex"
				flexDirection={{ xs: "column", sm: "row" }}
				justifyContent="space-between"
				alignItems={{ xs: "flex-start", sm: "center" }}
				p={3}
			>
				<SoftBox mb={{ xs: 3, sm: 0 }}>
					<SoftTypography
						variant="button"
						color="secondary"
						fontWeight="regular"
					>
						Mostrando {start} al{" "}
						{getState().globalFilter === "" ? end : getRowModel().rows.length}{" "}
						de {total} registro(s)
					</SoftTypography>
				</SoftBox>
				<Pagination
					count={pages}
					page={page}
					color={sidenavColor as any}
					variant="outlined"
					onChange={(e, value) => {
						setPage(value);
					}}
					disabled={loading}
				/>
			</SoftBox>
		</div>
	);
};
