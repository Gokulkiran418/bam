import { User, Role } from "@/models";
import { Route } from "@/models/Route";
import { create } from "zustand";

interface Auth {
    token?: string,
    user?: User,    
    routes: Route[],
    loadingRoutes: boolean,
    setUser: (user?: User) => void,
    setToken: (token?: string) => void,
    setRoutes: (routes: Route[]) => void,
    setLoadingRoutes: (loadingRoutes: boolean) => void,
}
const useAuthStore = create<Auth>((set) => ({    
    routes: [],
    loadingRoutes: false,
    setUser: (user) => set(({ user })),
    setToken: (token) => set(({ token })),
    setRoutes: (routes: Route[]) => set(({ routes })),
    setLoadingRoutes: (loadingRoutes: boolean) => set(({ loadingRoutes })),
}));
export default useAuthStore;