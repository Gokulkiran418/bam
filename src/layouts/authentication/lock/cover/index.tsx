/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.2
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/
'use client'
import { useEffect, useState } from "react";

import { useRouter } from 'next/navigation'
// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";

// Authentication layout components
import CoverLayout from "@/layouts/authentication/components/CoverLayout";

// Images
import curved7 from "@/assets/images/curved-images/curved7.jpg";


import { User } from "@/models";
import { minLength, object, string } from "valibot";
import { SubmitHandler, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import FieldInput from "@/components/Fields/FieldInput";
import Fade from "@mui/material/Fade";
import CircularProgress from "@mui/material/CircularProgress";
import useAuthStore from "@/store/authStore";
import SoftAlert from "@/components/SoftAlert";
//MUI icons
import ErrorIcon from '@mui/icons-material/Error';
import { db } from "@/indexDb/db";

import {getCookie, setCookie, deleteCookie} from "@/actions/Cookies";
interface Login {
  password: string;
  username?: string;
}
const Cover = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState<string>('');
  const { setUser, setToken } = useAuthStore();

  const router = useRouter();
  const schema = object({
    password: string(),
  });
  const { control, handleSubmit, formState: { errors } } = useForm<Login>({
    defaultValues: { password: "" },
    resolver: valibotResolver(schema),
  });
  const onSubmit: SubmitHandler<Login> = async (data) => {
    const userCookie = await getCookie('user');
    const user = JSON.parse(userCookie??"{}") as User;
    data.username = user.username;
    setLoading(true);
    fetch(`/api/Auth/Unlock`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': 'http://localhost:3000'
      },
      credentials: 'include',
      body: JSON.stringify(data),
    }).then(async (response) => {
      if (response.ok) {
        setError(null);        
        const json  = await response.json();
        let user = json.user as User;        
        setUser(user);
        setToken(json.token);
        if(user.assignedPhoneNumbers!=null)
        {
          const phones =user!.assignedPhoneNumbers!.map((p)=>p.phoneNumber);
          await db.phoneNumbers.clear();
          const id = await db.phoneNumbers.bulkAdd(phones);
        }
        user.assignedPhoneNumbers=[];
        Promise.all([
            setCookie('jwt', json.token, 43200),
            setCookie('user', JSON.stringify(user), 31536000)
        ]).then(()=>{
          router.push('/');
        });
      }
      else {
        const message = await response.text();
        setError(message);
      }
    }).catch((e) => {
      console.log('Error');
      console.log(e);
    }).finally(() => {
      setLoading(false);
    });
  }

  const handleLogout = () => {
    setUser(undefined);
    setToken(undefined);
    db.phoneNumbers.clear();
    Promise.all([
      deleteCookie('jwt'),
      deleteCookie('user')
    ]).then(()=>{
      router.push('/Auth/Login');
    });

  };
  
  useEffect(() => {
    getCookie('user').then(async (result)=>{
      if(result != undefined)
      {
        const user = JSON.parse(result) as User;
        setName(`${user.name}, ${user.lastName}`);
      }
    });
  }, []);
  return (
    <CoverLayout
      image={curved7.src}
      header={
        <SoftBox textAlign="center">
          <SoftTypography variant="h4" fontWeight="bold">
            {name}
          </SoftTypography>
          <SoftTypography variant="body2" color="text">
            Introduzca la contraseña para desbloquear su cuenta.
          </SoftTypography>
        </SoftBox>
      }
      top={30}
    >
      <SoftBox component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
        <SoftBox mb={2}>
          <FieldInput control={control} type="password" name="password" placeholder="Contraseña" error={errors.password ? true : false} />
          <SoftTypography color="error" variant="caption">
            {errors.password?.message}
          </SoftTypography>
        </SoftBox>
        <SoftButton variant="gradient" color="dark" size="large" type="submit" fullWidth>
          <Fade in={loading}>
            <CircularProgress color="inherit" size={"20px"} />
          </Fade>&nbsp;&nbsp;
          Desbloquear
        </SoftButton>
        <SoftBox mt={2}>
          <SoftButton variant="gradient" color="secondary" size="large" fullWidth onClick={handleLogout}>
            Cambiar de usuario
          </SoftButton>
        </SoftBox>

        <SoftBox mt={3} textAlign="center">
          {
            error != null && (
              <SoftAlert color="error">
                <ErrorIcon />&nbsp;
                {error}
              </SoftAlert>
            )
          }
        </SoftBox>
      </SoftBox>
    </CoverLayout>
  );
}

export default Cover;
