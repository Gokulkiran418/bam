'use client';
import { Configuration } from "@/models";
import useAxios from "@/hooks/useAxios";

const useConfigurationService  = () => {
    const getLayout = useAxios<Configuration>({
        method: 'GET',
        url: '/api/Configuration/Layout',
    });
    return {
        getLayout
    };
}
export default useConfigurationService;