'use client';
import React, { Fragment, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation'
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import Link from 'next/link';
// @mui material components
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from '@mui/material/Grid2';
import Divider from "@mui/material/Divider";
import { CircularProgress, Fade, Grow, Skeleton } from '@mui/material';
// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// Soft UI Dashboard PRO React components
import SoftButton from "@/components/SoftButton";
import SoftTypography from "@/components/SoftTypography";
import SoftBox from "@/components/SoftBox";
import SoftSelect from '@/components/SoftSelect';
import SoftAvatar from '@/components/SoftAvatar';
import FieldInput from '@/components/Fields/FieldInput';


import { User, Role, Company, Country, PhoneNumber } from '@/models';

import PhoneNumbers from '@/components/pages/usuarios/phoneNumbers';
import Fetch from '@/tools/fetch';

const NuevoUsuarioPage = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState<PhoneNumber[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loadingPhoneNumber, setLoadingPhoneNumber] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [user] = useState<User & { passwordConfirmation: string }>({
    id: "",
    company: null,
    username: "",
    password: "",
    name: "",
    lastName: "",
    workstation: "",
    dial: "",
    number: "",
    role: null,
    assignedPhoneNumbers: [],
    bgColor: "info",
    creationOn: new Date(),
    creationBy: "",
    passwordConfirmation: ""
  });
  const { control, handleSubmit, watch, formState: { errors } } = useForm<User>({
    defaultValues: user
  });
  const onSubmit: SubmitHandler<User> = async (data) => {
    setLoading(true);
    data.assignedPhoneNumbers = (data.assignedPhoneNumbers??[]).filter(x => x.id !== '');
    Fetch({ url: `/api/Users/Insert`, body: JSON.stringify(data),  method: 'POST', }).then(async (data) => {
      if (data.ok) {
          router.push('/Usuarios');
      }
      console.log('Hubo un error al guardar el usuario.')

    }).catch((error) => {
      console.log(error);
    }).finally(() => {
      setLoading(false);
    });
  }
  const handleCompanyChange = (e: Company) => {
    setLoadingPhoneNumber(true);
    Fetch({ url: `/api/PhoneNumbers/Companies/${e.id}`}).then(async (data) => {
      if (data.ok) {
        let response = await data.json();
        setPhoneNumber(response);
      }
    }).catch((error) => {
      console.log(error);
    }).finally(() => {
      setLoadingPhoneNumber(false);
    });
  }
  useEffect(() => {
    Fetch({ url: `/api/Companies/All`}).then(async (data) => {
      if (data.ok) {
        let response = await data.json();
        setCompanies(response);
      }

    }).catch((error) => {
      console.log(error);
    });
    Fetch({ url: `/api/Roles/All`}).then(async (data) => {
      if (data.ok) {
        let response = await data.json();
        setRoles(response);
      }
    }).catch((error) => {
      console.log(error);
    });
    Fetch({ url: `/api/Countries/All` }).then(async (data) => {
      if (data.ok) {
        let response = await data.json();
        setCountries(response);
      }
    }).catch((error) => {
      console.log(error);
    });
  }, [])
  return (
    <SoftBox pt={3} pb={3}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          {
            watch().role?.name!=="Administrador" && (
              <Grid size={{xs:12, md:3}}>
                <SoftBox mb={3}>
                  <Grow in={watch().role?.name!=="Administrador"}>
                    <Card>
                      <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="h6" fontWeight="bold" >Números Asignados</SoftTypography>
                      </SoftBox>
                      <CardContent style={{ "maxHeight": "300px", "overflow": "auto" }}>
                        <Grid container>
                          {
                            !loadingPhoneNumber && phoneNumber.map((item, index) => (
                              <PhoneNumbers control={control} key={index} index={index} phoneNumber={item} />
                            ))
                          }
                          {
                            loadingPhoneNumber && [...new Array(8)].map((item, index) => (
                              <Fragment key={index}>
                                <Grid size={6} style={{ paddingBottom: '7px', paddingTop: '7px' }}>
                                  <SoftBox display="flex" alignItems="center" justifyContent="center">
                                    <Skeleton variant='rounded' width={'90%'} height={15} />
                                  </SoftBox>
                                </Grid>
                                <Grid size={6} container spacing={0} style={{ paddingBottom: '7px', paddingTop: '7px' }}>
                                  <Grid size={6}>
                                    <SoftBox display="flex" alignItems="center" justifyContent="center">
                                      <Skeleton variant='rounded' width={'90%'} height={15} />
                                    </SoftBox>
                                  </Grid>
                                  <Grid size={6}>
                                    <SoftBox display="flex" alignItems="center" justifyContent="center">
                                      <Skeleton variant='rounded' width={'90%'} height={15} />
                                    </SoftBox>
                                  </Grid>
                                </Grid>
                              </Fragment>
                            ))
                          }
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grow>
                </SoftBox>
              </Grid>
            )
          }
          <Grid size={{xs:12, md: watch().role?.name !== "Administrador" ? 9 : 12}}>
            <SoftBox mb={3} >
              <Grow in>
              <Card>
                <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                  <SoftBox>
                    <SoftTypography variant="h6" fontWeight="bold">Información Básica</SoftTypography>
                  </SoftBox>
                </SoftBox>
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid size={6}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Nombre(s)
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput name="name" control={control} placeholder={"Nombre(s)"} />
                    </Grid>
                    <Grid size={6}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Apellido(s)
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput name="lastName" control={control} placeholder={"Apellido(s)"} />
                    </Grid>
                    <Grid size={3}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Correo Electrónico
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput name="username" control={control} placeholder={"Correo Electrónico"} />
                    </Grid>
                    <Grid size={3}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Puesto
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput name="workstation" control={control} placeholder={"Puesto"} />
                    </Grid>
                    <Grid size={3}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Lada
                        </SoftTypography>
                      </SoftBox>
                      <Controller
                        name="dial"
                        control={control}
                        render={
                          ({ field: { value, onChange } }) => (
                            <SoftSelect
                              placeholder="Lada"
                              type="text"
                              defaultValue={countries.filter(x => x.dial == value)}
                              value={countries.filter(x => x.dial == value)}
                              options={countries}
                              onChange={(e: Country) => onChange(e.dial)}
                              getOptionLabel={(option: Country) => (
                                <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                  <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/img/flags/${option.fifa}.png`} size="xs" alt={option.fifa} variant="rounded" />
                                  <SoftTypography variant="caption" verticalAlign="middle">{` +${option.dial}`}</SoftTypography>
                                </SoftBox>
                              )}
                            />
                          )
                        }
                      />
                    </Grid>
                    <Grid size={3}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize" options
                        >
                          Numero de teléfono
                        </SoftTypography>
                      </SoftBox>
                      <FieldInput name="number" control={control} placeholder={"Numero de teléfono"} />
                    </Grid>
                    <Grid size={4}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Compañía
                        </SoftTypography>
                      </SoftBox>
                      <Controller
                        name="company"
                        control={control}
                        render={
                          ({ field: { value, onChange } }) => (
                            <SoftSelect
                              placeholder="Compañía"
                              type="text"
                              defaultValue={value}
                              value={value}
                              options={companies}
                              onChange={(e: Company) => {
                                onChange(e);
                                handleCompanyChange(e);
                              }}
                              getOptionValue={(option: Company) => option }
                              getOptionLabel={(option: Company) => (
                                <SoftBox display="flex" flexDirection="row" alignItems="center" >
                                  {option.logo && <SoftAvatar src={`${process.env.NEXT_PUBLIC_API_URL}/Companies/${option.id}/logo/${option.logo}`} size="xs" alt={"USA"} variant="rounded" />}
                                  <SoftTypography variant="caption" verticalAlign="middle">&nbsp;{option.name}</SoftTypography>
                                </SoftBox>
                              )
                              }
                            />
                          )
                        }
                      />
                    </Grid>
                    <Grid size={8}>
                      <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                        <SoftTypography
                          component="label"
                          variant="caption"
                          fontWeight="bold"
                          textTransform="capitalize"
                        >
                          Roles
                        </SoftTypography>
                      </SoftBox>
                      <Controller
                        name="role"
                        control={control}
                        render={
                          ({ field: { value, onChange } }) => (
                            <SoftSelect
                              placeholder="Roles"
                              type="text"
                              defaultValue={value}
                              value={value}
                              options={roles}
                              onChange={(e: Role) => onChange(e)}
                              getOptionLabel={(option: Role) => (option.name)}
                              getOptionValue={(option: Role) => option }
                            />
                          )
                        }
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
              </Grow>
            </SoftBox>
          </Grid>
          <Grid size={6}>
            <SoftBox mb={3}>
              <Grow in>
                <Card>
                  <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                    <SoftBox>
                      <SoftTypography variant="h6" fontWeight="bold">Contraseña</SoftTypography>
                      <SoftTypography variant="button" fontWeight="regular" color="text">Ambas contraseñas tienen que coincidir.</SoftTypography>
                    </SoftBox>
                  </SoftBox>
                  <CardContent >
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Contraseña
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput name="password" control={control} placeholder={"Contraseña"} type="password" />
                    <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                      <SoftTypography
                        component="label"
                        variant="caption"
                        fontWeight="bold"
                        textTransform="capitalize"
                      >
                        Confirmar la contraseña
                      </SoftTypography>
                    </SoftBox>
                    <FieldInput name="passwordConfirmation" control={control} placeholder={"Confirmar la contraseña"} type="password" />
                  </CardContent>
                </Card>
              </Grow>
            </SoftBox>
          </Grid>
          <Grid size={6}>
            <SoftBox mb={3}>
              <Grow in>
                <Card>
                  <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
                    <SoftBox>
                      <SoftTypography variant="h6" fontWeight="bold">Requisitos de la contraseña</SoftTypography>
                      <SoftTypography variant="button" fontWeight="regular" color="text">Siga esta guía para obtener una contraseña segura:</SoftTypography>
                    </SoftBox>
                  </SoftBox>
                  <SoftBox px={8} pb={3} lineHeight={1}>
                    <ul>
                      <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Al menos 6 caracteres</SoftTypography></li>
                      <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Al menos un número</SoftTypography></li>
                      <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Al menos un carácter especial</SoftTypography></li>
                      <li><SoftTypography variant="body2" fontWeight="regular" color='secondary'>Cámbiala a menudo</SoftTypography></li>
                    </ul>
                  </SoftBox>
                </Card>
              </Grow>
            </SoftBox>
            <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
              <SoftButton color='dark' variant="contained" component={Link} href={'/Usuarios'}>
                <ArrowBackIcon />&nbsp;
                Atrás
              </SoftButton>
              <SoftButton color='info' variant='contained' type="submit">
                <Fade in={loading}>
                  <CircularProgress color="inherit" size={"20px"} />
                </Fade>

                {
                  !loading && (
                    <SaveIcon />
                  )
                }
                &nbsp;&nbsp;
                Guardar
              </SoftButton>
            </SoftBox>
          </Grid>
        </Grid>
      </form>
    </SoftBox>
  );
};

export default NuevoUsuarioPage;
