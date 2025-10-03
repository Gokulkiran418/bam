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
'use client';
import { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { valibotResolver } from '@hookform/resolvers/valibot';
import { email, string, object, minLength, boolean } from 'valibot';
// react-router-dom components
import Link from "next/link";
import { useRouter } from 'next/navigation'

// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";
import SoftButton from "@/components/SoftButton";

// Authentication layout components
import CoverLayout from "@/layouts/authentication/components/CoverLayout";

// Images
import curved9 from "@/assets/images/curved-images/curved9.jpg";
import FieldInput from "@/components/Fields/FieldInput";
import SoftAlert from "@/components/SoftAlert";
import ErrorIcon from '@mui/icons-material/Error';
import CircularProgress from "@mui/material/CircularProgress";
import Fade from "@mui/material/Fade";

import useAuthStore from "@/store/authStore";


import FieldSwitch from "@/components/Fields/FieldSwitch";
import useSoftUIStore from "@/store/softUIStore";
import Fetch from "@/tools/fetch";
import { db } from "@/indexDb/db";
import { User } from "@/models";
import { setCookie } from "@/actions/Cookies";
interface Login {
  username: string;
  password: string;
  remember: boolean;
}
const Cover = ( ) => {
  const { sidenavColor } = useSoftUIStore();
  const [ loading, setLoading ] = useState<boolean>(false);
  const [ error, setError ] = useState<string | null>(null);
  const { setUser, setToken } = useAuthStore();
  const router = useRouter();
  const schema = object({
    username: string(),
    password: string(),
    remember: boolean()
  });
  const { control, handleSubmit, formState: { errors } } = useForm<Login>({
    defaultValues: { username: "", password: "" },
    resolver: valibotResolver(schema),
  });
  const onSubmit : SubmitHandler<Login> = async (data) => {
    setLoading(true);    
    fetch(`/api/Auth/Login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': 'http://localhost:3000'
      },
      credentials: 'include',
      body: JSON.stringify(data),
    }).then(async (response) => {
      if(response.ok)
      {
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
            setCookie('user', JSON.stringify(user), data.remember ? 31536000 : 86400)
        ]).then(()=>{
          router.push('/');
        });



      }
      else
      {
        const message = await response.text();
        setError(message);
      }
    }).catch((e)=>{
      setError(e.message);
    }).finally(()=>{
      setLoading(false);
    });
  };
  return (
    <CoverLayout
      title="Bienvenido de nuevo"
      color={sidenavColor}
      description="Introduzca su correo electrónico y contraseña para iniciar sesión"
      image={curved9.src}
    >
      <SoftBox component="form" role="form" onSubmit={handleSubmit(onSubmit)}>
        <SoftBox mb={2} lineHeight={1.25}>
          <SoftBox mb={1} ml={0.5}>
            <SoftTypography component="label" variant="caption" fontWeight="bold">
              Correo electrónico
            </SoftTypography>
          </SoftBox>
          <FieldInput control={control} name="username" type="email" placeholder="Correo electrónico" error={errors.username? true: false}/>
          <SoftTypography color="error" variant="caption">
            {errors.username?.message}
          </SoftTypography>
        </SoftBox>
        <SoftBox mb={2} lineHeight={1.25}>
          <SoftBox mb={1} ml={0.5}>
            <SoftTypography component="label" variant="caption" fontWeight="bold">
              Contraseña
            </SoftTypography>
          </SoftBox>
          <FieldInput control={control} name="password" type="password" placeholder="Contraseña"  error={errors.password? true: false}/>
          <SoftTypography color="error" variant="caption">
            {errors.password?.message}
          </SoftTypography>
        </SoftBox>
        <SoftBox display="flex" alignItems="center">          
          <FieldSwitch control={control} name="remember" value={false} />
          <Controller
            name={'remember'}
            control={control}
            defaultValue={false}
            render={({ field : { value, onChange }}) => (
              <SoftTypography
                variant="button"
                fontWeight="regular"              
                sx={{ cursor: "pointer", userSelect: "none" }}
                onClick={() => {
                  onChange(!value);
                }}
              >
                &nbsp;&nbsp;Recuérdame
              </SoftTypography>
            )}
          />
          
        </SoftBox>
        <SoftBox mt={4} mb={1}>
          <SoftButton variant="contained" color={sidenavColor} type="submit" fullWidth>     
            <Fade in={loading}>
              <CircularProgress color="inherit" size={"20px"} />
            </Fade>&nbsp;&nbsp;
            Iniciar sesión            
          </SoftButton>
        </SoftBox>
        
        <SoftBox mt={3} textAlign="center">
          <SoftTypography variant="button" color="text" fontWeight="regular">
            Don&apos;t have an account?{" "}
            <SoftTypography
              component={Link}
              href="/authentication/sign-up/cover"
              variant="button"
              color={sidenavColor}
              fontWeight="medium"
              
            >
              Sign up
            </SoftTypography>
          </SoftTypography>
        </SoftBox>
        <SoftBox mt={3} textAlign="center">
          {
            error !=null && (
              <SoftAlert color="error"> 
                <ErrorIcon/>&nbsp;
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
