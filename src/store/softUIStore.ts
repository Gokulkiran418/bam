import {create} from 'zustand';
import Envioroment from '@/tools/Envioroment';
type SoftUIStore = {
    miniSidenav: boolean;
    transparentSidenav: boolean;
    sidenavColor: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark";
    transparentNavbar: boolean;
    fixedNavbar: boolean;
    openConfigurator: boolean;
    direction: string;
    layout: "dashboard" | "vr" |  "page" ;
    darkMode: boolean;
    setMiniSidenav: (value: boolean) => void;
    setTransparentSidenav: (value: boolean) => void;
    setSidenavColor: (value: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark") => void;
    setTransparentNavbar: (value: boolean) => void;
    setFixedNavbar: (value: boolean) => void;
    setOpenConfigurator: (value: boolean) => void;
    setDirection: (value: string) => void;
    setLayout: (value: "dashboard" | "vr" | "page") => void;
    setDarkMode: (value: boolean) => void;
};

const useSoftUIStore = create<SoftUIStore>((set) => ({
    miniSidenav: false,
    transparentSidenav: true,
    sidenavColor: Envioroment.get("NEXT_PUBLIC_TYPE")=="Telnyx"?"info": "error",
    transparentNavbar: true,
    fixedNavbar: true,
    openConfigurator: false,
    direction: "ltr",
    layout: "page",
    darkMode: false,
    setMiniSidenav: (value: boolean) => set({ miniSidenav: value }),
    setTransparentSidenav: (value: boolean) => set({ transparentSidenav: value }),
    setSidenavColor: (value: "primary" | "secondary" | "info" | "success" | "warning" | "error" | "dark") => set({ sidenavColor: value }),
    setTransparentNavbar: (value: boolean) => set({ transparentNavbar: value }),
    setFixedNavbar: (value: boolean) => set({ fixedNavbar: value }),
    setOpenConfigurator: (value: boolean) => set({ openConfigurator: value }),
    setDirection: (value: string) => set({ direction: value }),
    setLayout: (value: "dashboard"| "vr" | "page") => set({ layout: value }),
    setDarkMode: (value: boolean) => set({ darkMode: value})
}));

export default useSoftUIStore;