'use client';
import { Route }  from "@/models/Route";
import useAxios from "@/hooks/useAxios";

const useRouteService  = () => {
    const getAll = useAxios<Route[]>({
        method: 'GET',
        url: '/api/Routes/All',
    });
    return {
        getAll: getAll
    };
}
export default useRouteService;