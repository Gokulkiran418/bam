import useAxios from "@/hooks/useAxios"

export const useAuthService = () => {
    const login = useAxios({});
    return {
        login: ()=>login.execute()
    }
}