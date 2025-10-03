'use client';
import SoftBox from "@/components/SoftBox";
import Card from "@mui/material/Card";
import SoftTypography from "@/components/SoftTypography";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid2";
import FieldInput from "@/components/Fields/FieldInput";
import {Controller, SubmitHandler, useForm} from "react-hook-form";
import SoftAlert from "@/components/SoftAlert";
import ErrorIcon from "@mui/icons-material/Error";
import SoftButton from "@/components/SoftButton";
import Link from "next/link";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
import SaveIcon from "@mui/icons-material/Save";
import useSoftUIStore from "@/store/softUIStore";
import {useEffect, useState} from "react";
import SoftSelect from "@/components/SoftSelect";
import {Prospectus} from "@/models/Prospectus";
import Fetch from "@/tools/fetch";
import {toast} from "sonner";
import {useParams, useRouter} from "next/navigation";
import FormControlLabel from "@mui/material/FormControlLabel";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import {undefined} from "valibot";
import useAuthStore from "@/store/authStore";


const Page = () => {
    const params = useParams();
    const { sidenavColor } = useSoftUIStore();
    const { user } = useAuthStore();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [ prospectus, setProspectus ] = useState<Prospectus>({
        id: '',
        operatorName: '',
        name: '',
        phone: '',
        address: '',
        area: '',
        notes: '',
        noteList: [],
        status: '',
        statusQA: '',
        transferred: '',
        referred: false,
        referredName: '',
        referredPhone: '',
        updatedBy: '',
        updatedOn: '',
        creationBy: '',
        creationOn: '',

    })
    const { handleSubmit, control, formState: { errors } } = useForm<Prospectus>(
        {
            defaultValues: prospectus,
            values: prospectus
        }
    );
    const statusCalificador =[
        { "value": "Aceptado", "label": "Aceptado" },
        { "value": "Rechazado", "label": "Rechazado" },
        { "value": "Pendiente", "label": "Pendiente" },
    ];

    const statusOperador = [
        { "value": "Transferido", "label": "Transferido" },
        { "value": "Pendiente", "label": "Pendiente" },
        { "value": "No Molestar", "label": "No Molestar" },
    ];
    const onSubmit : SubmitHandler<Prospectus> = async (data) => {
        console.log(data);
        setLoading(true)
        const body = JSON.stringify(data);
        console.log(body);
        Fetch({ url: '/api/Prospectuses/Update', method: 'POST', body }).then((result)=>{
            if(result.ok)
            {
                setError(null);
                toast.success(
                    <SoftBox p={1} display="flex" flexDirection="column">
                        <SoftTypography fontWeight="bold"  variant="caption">Listo</SoftTypography>
                        <SoftTypography  variant="caption">Se ha actualizado correctamente</SoftTypography>
                    </SoftBox>
                );
                router.push('/CRM/Prospectos');

            }
            else
            {
                setError('Hubo un error al guardar');
            }
        }).finally(()=>setLoading(false));
    }
    useEffect(() => {
        if ( params.id != "") {
            Fetch({ url: `/api/Prospectuses/${params.id}` }).then(async (response) => {
                if (response.ok) {
                    const data = await response.json();

                    setProspectus(data);
                }
            });
        }
    }, [ ]);
    return (
        <SoftBox pt={3} pb={3}>
            <SoftBox mb={3} component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftBox>
                            <SoftTypography variant="h5" fontWeight="bold">Editar Prospecto</SoftTypography>
                            <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                        </SoftBox>
                    </SoftBox>
                    <CardContent>
                        <Grid container spacing={2}>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Nombre
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="name" />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Numero de teléfono
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="phone" />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Dirección
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="address" />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Area
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="area" />
                            </Grid>
                        </Grid>
                        <Grid container spacing={2}>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Transferido a
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="transferred" />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox display="flex" alignItems="center" justifyContent="center" height="100%">
                                    <FormControlLabel
                                        control={
                                            <FieldSwitch
                                                name={`referred`}
                                                value={false}
                                                control={control}
                                            />
                                        }
                                        label={
                                            <SoftBox display="flex" flexDirection="column" ml={3}>
                                                <SoftTypography
                                                    variant="caption"
                                                    color="dark"
                                                    fontWeight="bold"
                                                    textTransform="capitalize"
                                                >
                                                    Referido
                                                </SoftTypography>
                                            </SoftBox>
                                        }
                                    />
                                </SoftBox>
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Nombre Referido
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="referredName" />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Teléfono referido
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="referredPhone" />
                            </Grid>
                        </Grid>
                        <Grid container spacing={2}>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Notas
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="notes" />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Estatus Operador
                                    </SoftTypography>
                                </SoftBox>
                                <Controller
                                    name="status"
                                    control={control}
                                    render={
                                        ({ field: { value, onChange } }) => (
                                            <SoftSelect
                                                placeholder="Estatus Operador"
                                                type="text"
                                                defaultValue={statusOperador.find(x=> x.value == value)}
                                                value={statusOperador.find(x=> x.value == value)}
                                                options={statusOperador}
                                                onChange={(e: { value: number, label: string }) => onChange(e.value)}
                                                getOptionLabel={(option: { value: number, label: string }) => option.label}
                                                isDisabled={!user?.role?.permissions.includes('ProspectosOperador')}
                                            />
                                        )
                                    }
                                />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Estatus Calificador
                                    </SoftTypography>
                                </SoftBox>
                                <Controller
                                    name="statusQA"
                                    control={control}
                                    render={
                                        ({ field: { value, onChange } }) => (
                                            <SoftSelect
                                                placeholder="Estatus Calificador"
                                                type="text"
                                                defaultValue={statusCalificador.find(x=> x.value == value)}
                                                value={statusCalificador.find(x=> x.value == value)}
                                                options={statusCalificador}
                                                onChange={(e: { value: number, label: string }) => onChange(e.value)}
                                                getOptionLabel={(option: { value: number, label: string }) => option.label}
                                                isDisabled={!user?.role?.permissions.includes('ProspectosCalificador')}
                                            />
                                        )
                                    }
                                />
                            </Grid>
                            <Grid size={{xs:12, md:3}} p={1}>
                                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                    <SoftTypography
                                        component="label"
                                        variant="caption"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        Operador
                                    </SoftTypography>
                                </SoftBox>
                                <FieldInput control={control} name="operatorName" disabled />
                            </Grid>
                        </Grid>
                        <Grid container spacing={2}>
                            <Grid size={12} p={1}>
                                {
                                    error !=null && (
                                        <SoftAlert color="error">
                                            <ErrorIcon/>&nbsp;
                                            {error}
                                        </SoftAlert>
                                    )
                                }
                            </Grid>
                            <Grid size={12} p={1}>
                                <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                                    <SoftButton color='dark' variant="contained" component={Link} href={`/CRM/Prospectos`}>
                                        <ArrowBackIcon />&nbsp;
                                        Atrás
                                    </SoftButton>
                                    <SoftButton color={sidenavColor} variant='contained' type="submit">
                                        <Fade in={loading}>
                                            <CircularProgress color="inherit" size={"20px"} />
                                        </Fade>
                                        {
                                            !loading && (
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
    );
}
export default  Page;