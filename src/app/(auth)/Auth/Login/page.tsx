'use client';
import { useEffect, useState } from "react";
//Layouts
import Cover from "@/layouts/authentication/sign-in/cover";
import Basic from "@/layouts/authentication/sign-in/basic";
import Illustration from "@/layouts/authentication/sign-in/illustration";
//Store
import useSoftUIStore from "@/store/softUIStore";
//Service
import useConfigurationService from "@/service/useConfigurationService";
//Soft UI Dashboard React components
import SoftBox from "@/components/SoftBox";
import SoftAlert from "@/components/SoftAlert";
//MUI components
import CircularProgress from "@mui/material/CircularProgress";
import Grow  from "@mui/material/Grow";
import ErrorIcon from '@mui/icons-material/Error';

const LoginPage = () => {

  const [template, setTemplate] = useState<string>();

  const useConfiguration = useConfigurationService();
  
  const { execute, error, loading } = useConfiguration.getLayout;

  useEffect(() => {
    execute().then((data) => {
      if (data !== undefined) {
        setTemplate(data.value);
      }
    });
    if (typeof document !== 'undefined') {
      document.title = "Login - SMS";
    }
  }, []);

  if (loading) {
    return (
      <SoftBox
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress color="info" />
      </SoftBox>
    );
  }
  if (error) {
    return (
      <SoftBox
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <SoftAlert color="error">
          <ErrorIcon />&nbsp;
          {error.message || 'An error occurred while loading the layout'}
        </SoftAlert>
      </SoftBox>
    );
  }
  return (
    <Grow in>
      <div>
        {template === 'Basic' && <Basic />}
        {template === 'Illustration' && <Illustration />}
        {template === 'Cover' && <Cover />}
      </div>
    </Grow>
  );
}
export default LoginPage;
