import FieldInput from "@/components/Fields/FieldInput";
import FieldSwitch from "@/components/Fields/FieldSwitch";
import SoftBox from "@/components/SoftBox";
import SoftSelect from "@/components/SoftSelect";
import SoftTypography from "@/components/SoftTypography";
import useAuthStore from "@/store/authStore";
import { FormControlLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Controller } from "react-hook-form";
interface MainFormProps {
    control: any;
}
const MainForm = ({ control }: MainFormProps) => {
    const { user } = useAuthStore();
    
    const statusCalificador = [
        { "value": "Aceptado", "label": "Aceptado" },
        { "value": "Rechazado", "label": "Rechazado" },
        { "value": "Pendiente", "label": "Pendiente" },
    ];

    const statusOperador = [
        { "value": "Transferido", "label": "Transferido" },
        { "value": "Pendiente", "label": "Pendiente" },
        { "value": "No Molestar", "label": "No Molestar" },
    ];
    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                <Grid size={{ xs: 12, md: 3 }} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                        >
                            Fecha de Nacimiento
                        </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="operator_name" />
                </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 3 }} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                        >
                            Tipo de caso
                        </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="operator_name" />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                    <FieldInput control={control} name="operator_name" />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                                    defaultValue={statusOperador.find(x => x.value == value)}
                                    value={statusOperador.find(x => x.value == value)}
                                    options={statusOperador}
                                    onChange={(e: { value: number, label: string }) => onChange(e.value)}
                                    getOptionLabel={(option: { value: number, label: string }) => option.label}
                                    isDisabled={!user?.role?.permissions.includes('ProspectosOperador')}
                                />
                            )
                        }
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }} p={1}>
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
                                    defaultValue={statusCalificador.find(x => x.value == value)}
                                    value={statusCalificador.find(x => x.value == value)}
                                    options={statusCalificador}
                                    onChange={(e: { value: number, label: string }) => onChange(e.value)}
                                    getOptionLabel={(option: { value: number, label: string }) => option.label}
                                    isDisabled={!user?.role?.permissions.includes('ProspectosCalificador')}
                                />
                            )
                        }
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }} p={1}>
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                            component="label"
                            variant="caption"
                            fontWeight="bold"
                            textTransform="capitalize"
                        >
                            Nota
                        </SoftTypography>
                    </SoftBox>
                    <FieldInput control={control} name="note" />
                </Grid>
            </Grid>
        </>
    );
};
export default MainForm;