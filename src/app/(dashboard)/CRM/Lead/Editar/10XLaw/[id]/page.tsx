'use client';
import { useEffect, useState } from "react";
import FieldInput from "@/components/Fields/FieldInput";
import Schema from "@/components/pages/Leads/10XLaw/Schema";
import SoftAlert from "@/components/SoftAlert";
import SoftBox from "@/components/SoftBox"
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import { Lead } from "@/models";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Fade from "@mui/material/Fade";
import Grid from "@mui/material/Grid2";
import { useForm } from "react-hook-form";
import { toast, Toaster } from "sonner";
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ErrorIcon from '@mui/icons-material/Error';
import useSoftUIStore from "@/store/softUIStore";
import Link from "next/link";
import Fetch from "@/tools/fetch";
import { useParams, useRouter } from "next/navigation";
interface PageProps {
    params: { id: string }
}
const Page = () => {
  const params = useParams();

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string>();
    const [loading, setLoading] = useState(false);
    const [lead, setLead] = useState<Lead>({
        id: "",
        operatorName: "",
        first: "",
        last: "",
        fullName: "",
        phone: "",
        email: "",
        caseType: "-1",
        incidentDate: new Date(),
        areYouInjuredAnd: false,
        whosFaultWasTheAccident: "",
        didYouObtainTheOtherPartysDriversLicenseAndInsuranceInformation: "",
        didYouReceiveMedicalTreatment: "",
        whereDidTheAccidentHappen: "",
        birthDate: new Date(),
        address: "",
        address2: "",
        city: "",
        state: "",
        postalCode: "",
        summary: "",
        type: "10xLaw",
        send: false,
        compaign: null,
        mobile: null,
        sourceFirm: null,
        source: null,
        active: true,
        creationBy: "",
        creationOn: new Date(),
    });
    const router = useRouter();
    const { handleSubmit, control, formState: { errors } } = useForm<Lead>({
        defaultValues: lead,
        values: lead
    });
    const { sidenavColor } = useSoftUIStore();
    const onSubmit = async (data: Lead) => {

        setSaving(true);
        data.type = '10xLaw';
        const body = JSON.stringify(data);
        Fetch({ url: '/api/Lead/Update', method: 'POST', body }).then(async (res) => {
            if (res.ok) {
                const lead: Lead = await res.json();
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold" variant="caption">Listo</SoftTypography>
                        <SoftTypography variant="caption">Se ha Agrego correctamente</SoftTypography>
                    </SoftBox>
                );
                router.push('/CRM/Lead');
            }
            else {
                toast.error(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold" variant="caption">Error</SoftTypography>
                        <SoftTypography variant="caption">Hubo un error al insertar</SoftTypography>
                    </SoftBox>
                );
            }
        }).catch((e) => {
            toast.error(
                <SoftBox p={1} display="flex" flexDirection="column">
                    <SoftTypography fontWeight="bold" variant="caption">Error</SoftTypography>
                    <SoftTypography variant="caption">Hubo un error al insertar</SoftTypography>
                </SoftBox>
            );
        }).finally(() => {
            setSaving(false);
        });
    }
    const dateFormat = (date: Date) => {
        const newDate = new Date(date);
        const year = newDate.getFullYear();
        const month = newDate.getMonth() + 1 < 10 ? `0${newDate.getMonth() + 1}` : newDate.getMonth() + 1;
        const day = newDate.getDate() < 10 ? `0${newDate.getDate()}` : newDate.getDate();
        return `${year}-${month}-${day}`;
      }
    useEffect(() => {
        setLoading(true);
        console.log(params.id);
        if (params.id != undefined && params.id != "") {
            Fetch({ url: `/api/Lead/${params.id}` }).then(async (response) => {
                if (response.ok) {
                    const data = await response.json();
                    data.incidentDate = dateFormat(data.incidentDate);
                    setLead(data);
                        console.log(data);
                }
            }).finally(() => {
                setLoading(false);
            });
        }
    }, []);
    return (
        <SoftBox pt={3} pb={3}>
            <Toaster richColors />
            <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Editar Forma Lead - 10XLaw</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                    <CardContent>
                        <Grid container>
                            {
                                Schema(control).map((field, index) => {
                                    if (field.type === 'input') {
                                        return (
                                            <Grid size={{ xs: 12, md: field.grid!.md }} p={1} key={index}>
                                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                                    <SoftTypography
                                                        component="label"
                                                        variant="caption"
                                                        fontWeight="bold"
                                                        textTransform="capitalize"
                                                    >
                                                        {field.label}
                                                    </SoftTypography>
                                                </SoftBox>
                                                <FieldInput {...field.input! as any} />
                                            </Grid>
                                        )
                                    }
                                    if (field.type === 'title') {
                                        return (
                                            <Grid size={{ md: 12 }} p={1} key={index}>
                                                <SoftTypography variant="h6" fontWeight="bold">{field.label}</SoftTypography>
                                            </Grid>
                                        )
                                    }
                                    if (field.type === 'divider') {
                                        return (
                                            <Grid size={12} p={1} key={index}>
                                                <Divider />
                                            </Grid>
                                        )
                                    }
                                })
                            }
                        </Grid>
                        <Grid container>
                            <Grid size={12} p={1}>
                                {
                                    error != null && (
                                        <SoftAlert color="error">
                                            <ErrorIcon />&nbsp;
                                            {error}
                                        </SoftAlert>
                                    )
                                }
                            </Grid>
                            <Grid size={12} p={1}>
                                <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                    <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/Lead/Nuevo`}>
                                        <ArrowBackIcon />&nbsp;
                                        Atrás
                                    </SoftButton>
                                    <SoftButton color={sidenavColor} variant='contained' type="submit">
                                        <Fade in={saving}>
                                            <CircularProgress color="inherit" size={"20px"} />
                                        </Fade>
                                        {
                                            !saving && (
                                                <SaveIcon />
                                            )
                                        }
                                        &nbsp;&nbsp;
                                        Guardar
                                    </SoftButton>
                                </SoftBox>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </SoftBox>
        </SoftBox>
    )
}
export default Page;