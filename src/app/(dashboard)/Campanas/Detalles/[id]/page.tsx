'use client';
import { useEffect, useState } from 'react';
import Swal from "sweetalert2";
// Soft UI Dashboard PRO React example components
import Card from "@mui/material/Card";
import SoftBox from "@/components/SoftBox";
import SoftInput from "@/components/SoftInput";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";

import VerticalBarChart from "@/examples/Charts/BarCharts/VerticalBarChart";
import PieChart from '@/components/pages/campaign/PieChart';
import Skeleton from '@mui/material/Skeleton';
import Grow from '@mui/material/Grow';
import Fetch from '@/tools/fetch';
import { Campaign } from '@/models';
import Grid from '@mui/material/Grid2';
import { CardContent } from '@mui/material';
import { useParams } from 'next/navigation';
interface DetailsProps{
    params: { id: string };
}
const Details = ( ) => {
    const params = useParams();
    const [loading, setLoading] = useState(true);
    const [campaign, setCampaign] = useState<Campaign>({
        id: '',
        groupId: '',
        name: '',
        message:null,
        status: null,
        detail: [],
        creationOn: '',
        creationBy: '',
        group: null
    });
    const [chart, setChart] = useState<{
        labels: any[],
        data: number[]
    }>({
        labels: [],
        data: []
    });
    const cotejar = () => {
        Fetch({url:`v1/api/Campaign/Cotejar/${params.id}`}).then((result) => {
            if (result.ok) 
            {
                Swal.fire("Listo!", "Se realizo Correctamente", "success")
            }
            else
            {
                //Swal.fire("Hubo un error!", "Hubo un error Al cotejar: "+data.details.toString(), "error")
            }
        });
    }
    useEffect(() => {
        Fetch({url:`/api/Campaign/Get/${params.id}`}).then(async (result) => {
            if (result.ok) {
                const campaign : Campaign = await result.json();
                console.log(campaign);
                setCampaign(campaign);
                const error = campaign.detail.filter(x => x.status !== "Complete").map((detail) => detail.details);
                const labels: any[] = [];
                const indexLabel = labels.findIndex((element) => element === undefined);
                labels[indexLabel] = "Blocked due to STOP message Messages cannot be sent from '' to 'Phone Number' due to an existing block rule."

                let blocked = [error.filter(x => x?.includes("Blocked due to STOP message Messages cannot be sent from")).length];
                labels.filter(x => !x.includes("Blocked due to STOP message Messages cannot be sent from")).map((label) => {
                    let count = 0;

                    error.map((detail) => {
                        if (detail === label) {
                            count = count + 1;
                        }
                        return null;
                    });

                    blocked.push(count);
                    return null; 
                });
                setChart({ labels, data: blocked });
                console.log(blocked)
                console.log(labels)
            }
            
        }).finally(() => {
            setLoading(false);
        });
    }, [params.id]);
    return (
        <SoftBox pt={3} pb={3}>
            <Grid container>
                <Grid size={12} p={1}>
                    <Card>
                        <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                            <SoftBox>                       
                                <SoftTypography variant="h5" fontWeight="bold">Detalles de la campaña</SoftTypography>
                                <SoftTypography variant="button" fontWeight="regular" color="text"> </SoftTypography>
                            </SoftBox>
                        </SoftBox>
                        <CardContent>
                            <Grid container spacing={2}>
                                <Grid size={4} p={1}>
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
                                    <SoftInput value={campaign?.name} disabled/>
                                </Grid>
                                <Grid size={4} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Nombre del grupo
                                        </SoftTypography>
                                    </SoftBox>
                                    <SoftInput value={campaign?.group !== undefined } disabled/>
                                </Grid>
                                <Grid size={4} p={1}>
                                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                                        <SoftTypography
                                            component="label"
                                            variant="caption"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            Mensaje
                                        </SoftTypography>
                                    </SoftBox>
                                    <SoftInput value={campaign?.message} disabled multiline rows={5} />
                                </Grid>
                                
                            </Grid>
                           
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>     
            <Grid container>
                <Grid size={9} p={1}>
                    <VerticalBarChart
                        title="Detalles"
                        chart={{
                            labels: ["Errores", "Correctos"],
                            datasets: [{
                                label: "Mensajes enviados",
                                color: "dark",
                                data: [campaign.detail.filter(x => x.status !== "Complete").length, campaign.detail.filter(x => x.status === "Complete").length],
                            }],
                        }}
                    />
                </Grid>
                <Grid size={3} p={1}>
                    <PieChart
                        title = "Errores"
                        description = "Errores que hubo durante el envió de la campañas"
                        chart = {{
                            labels: chart.labels,
                            datasets: {
                                label: "Errores",
                                backgroundColors: ["info", "primary", "dark", "secondary", "primary"],
                                data: chart.data,
                            },
                        }}
                    />
                </Grid>
            </Grid>      
        </SoftBox>
    );
}

export default Details;