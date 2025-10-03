"use client";
import Link from "next/link";
import SoftBox from "@/components/SoftBox";
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
// Mui components
import Grid from "@mui/material/Grid2";
// Soft UI icons
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { Table, TableBody, TableCell, TableRow } from "@mui/material";

import sweetJames from "@/assets/images/Personal-Injury.webp";
import broadwayLaw from "@/assets/images/pic9.webp";
import theWordJusticeFirm from "@/assets/images/theWordJusticeFirm.jpg";
import swanson from "@/assets/images/swanson.avif";
import oracleLaw from "@/assets/images/oraclelaw.avif";
import HeadCell from "@/components/reactTable/HeadCell";
const Page = () => {
	const leads = [
		{
			background: sweetJames.src,
			name: "Sweet James",
			url: "/CRM/Lead/Nuevo/SweetJames",
		},
		{
			background: broadwayLaw.src,
			name: "Brodway Law",
			url: "/CRM/Lead/Nuevo/BroadwayLaw",
		},
		{
			background: theWordJusticeFirm.src,
			name: "Docket Launch",
			url: "/CRM/Lead/Nuevo/DocketLaunch",
		},
		{
			background: swanson.src,
			name: "Swanson Law",
			url: "/CRM/Lead/Nuevo/SwansonLaw",
		},
		{
			background: oracleLaw.src,
			name: "Oracle Law",
			url: "/CRM/Lead/Nuevo/OracleLaw",
		},
		{
			background: oracleLaw.src,
			name: "Larry H Parker",
			url: "/CRM/Lead/Nuevo/LarryHParker",
		},
		{
			background: broadwayLaw.src,
			name: "EMB",
			url: "/CRM/Lead/Nuevo/EMB",
		},
		{
			background: broadwayLaw.src,
			name: "Wilshire Law Firm",
			url: "/CRM/Lead/Nuevo/WilshireLawFirm",
		},
		{
			background: broadwayLaw.src,
			name: "10XLaw",
			url: "/CRM/Lead/Nuevo/10XLaw",
		},
		{
			background: broadwayLaw.src,
			name: "Cmp Law Group",
			url: "/CRM/Lead/Nuevo/CmpLawGroup",
		},
	];
	return (
		<SoftBox pt={3} pb={3}>
			<Grid container>
				<Table>
					<SoftBox component="thead">
						<TableRow>
							<HeadCell sorted={"none"} width={"auto"}>
								{""}
							</HeadCell>
							<HeadCell sorted={"none"} width={"auto"}>
								Nombre
							</HeadCell>
							<HeadCell sorted={"none"} width={"auto"}>
								{""}
							</HeadCell>
						</TableRow>
					</SoftBox>
					<TableBody>
						{leads.map((lead) => (
							<TableRow className="border-b transition duration-300 ease-in-out hover:bg-gray-100 dark:hover:bg-navy-600">
								<TableCell className="min-w-[150px] border-white/0 py-3 pr-4 text-sm font-bold text-navy-700 dark:text-white">
									<SoftBox display="flex">
										<div
											style={{
												width: "400px",
												height: "130px",
												backgroundSize: "cover",
												backgroundPosition: "center",
												borderRadius: "10px",
												backgroundImage: `url(${lead.background})`,
											}}
										></div>
									</SoftBox>
								</TableCell>
								<TableCell>
									<SoftTypography>{lead.name}</SoftTypography>
								</TableCell>
								<TableCell className="min-w-[150px] border-white/0 py-3 pr-4 text-sm font-bold text-navy-700 dark:text-white">
									<SoftButton href={lead.url} color="info">
										Nuevo
									</SoftButton>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Grid>

			<Grid container>
				<Grid size={12} p={1}>
					<SoftBox
						mt={3}
						width="100%"
						display="flex"
						justifyContent="space-between"
					>
						<SoftButton
							color="dark"
							variant="contained"
							component={Link}
							href={`/CRM/Lead`}
						>
							<ArrowBackIcon />
							&nbsp; Atrás
						</SoftButton>
					</SoftBox>
				</Grid>
			</Grid>
		</SoftBox>
	);
};
export default Page;
