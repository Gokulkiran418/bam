'use client';
import { useEffect } from "react";
import DashboardLayout from "@/examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "@/examples/Navbars/DashboardNavbar";
import Footer from "@/examples/Footer";
import useRouteService from "@/service/useRouteService";
import useAuthStore from "@/store/authStore";

const PageLayout = ({ children }: { children: React.ReactNode }) => {
  const { getAll } = useRouteService();
  const { setLoadingRoutes, setRoutes }= useAuthStore();
  const { loading, execute, data, error } = getAll;
  useEffect(() => {
    setLoadingRoutes(true);
    execute().then((routes) =>{
      setRoutes(routes??[]);
    }).finally(() => {
      setLoadingRoutes(false);
    });
  }, []);
  return (
    <DashboardLayout>
      <DashboardNavbar />
      {children}
      <Footer
        company={{ href: "https://devexstudio.com.mx/", name: "Devexstudio" }}
        links={[]}
      />
    </DashboardLayout>
  );
};
export default PageLayout;
