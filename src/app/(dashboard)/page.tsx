'use client';
import SoftAlert from "@/components/SoftAlert";
import CRM from "@/layouts/dashboards/crm";
import Smart from "@/layouts/dashboards/smart-home";
import useSignalRStore from "@/store/signalRStore";
const Inicio = () => {
    const { error }= useSignalRStore();
    return (
        <>
            { error != null && <SoftAlert  color="error">Hay un problema con el websocket con signalr: {error}</SoftAlert> }
            <CRM/>
        </>
    )
};
export default Inicio;