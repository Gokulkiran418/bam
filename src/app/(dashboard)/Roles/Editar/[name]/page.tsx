'use client'
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ColumnDef, SortingState } from '@tanstack/react-table';
import Link from 'next/link';
import { useRouter, notFound, useParams } from 'next/navigation';

// Soft UI icons
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// Soft UI components
import FieldInput from '@/components/Fields/FieldInput';
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import SoftButton from '@/components/SoftButton';
import useSoftUIStore from '@/store/softUIStore';
//Mui components
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Fade from '@mui/material/Fade';
import CircularProgress from '@mui/material/CircularProgress';
import Fetch from '@/tools/fetch';
import Swal from 'sweetalert2';
import { toast } from 'sonner';
import SoftAvatar from '@/components/SoftAvatar';
import useFilePreview from '@/tools/useFilePreview';
import SoftSelect from '@/components/SoftSelect';
import { Company, Country, PhoneNumber, Role } from '@/models';
import FieldCheckbox from '@/components/Fields/FieldCheckbox';
import FormControlLabel from '@mui/material/FormControlLabel';
interface FormRole {
  name: string;
  description: string;
  permissions: string[];
  access: { value: string }[];

}
interface EditProps {
  params: { name: string }
}
const Edit = () => {
  const params = useParams();
  const router = useRouter();
  const { sidenavColor } = useSoftUIStore();
  const [role, setRole] = useState<Role>({
    id: '',
    name: '',
    description: '',
    permissions: [],
    access: [],
    active: false,
    creationOn: new Date(),
    creationBy: '',
  });
  const [loading, setLoading] = useState(false);
  const [sites] = useState<{ label: string, value: string }[]>([
    { label: 'Mensajes', value: 'Mensajes' },
    { label: 'Lista Negra', value: 'ListaNegra' },
    { label: 'Grupos', value: 'Grupos' },
    { label: 'Email', value: 'Email' },
    { label: 'Compañas', value: 'Campanas' },
    { label: 'Usuarios', value: 'Usuarios' },
    { label: 'Compañias', value: 'Companias' },
    { label: 'Teléfonos', value: 'Telefonos' },
    { label: 'Roles', value: 'Roles' },
    { label: 'Configuración', value: 'Configuracion' },
    { label: 'AA (Todos)', value: 'AA' },
    { label: 'AA (Propios)', value: 'AAPropios' },
    { label: 'PI (Todos)', value: 'PI' },
    { label: 'PI (Propios)', value: 'PIPropios' },
    { label: 'WC (Todos)', value: 'WC' },
    { label: 'WC (Propios)', value: 'WCPropios' },
    { label: 'Lead (Todos)', value: 'Lead' },
    { label: 'Lead (Propios)', value: 'LeadPropios' },
    { label: 'Broadway Law(API)', value: 'BroadwayLaw' },
    { label: 'Sweet James(API)', value: 'SweetJames' },
    { label: 'Docket Launch(API)', value: 'DocketLaunch' },
    { label: 'Swanson Law Group(API)', value: 'SwansonLaw' },
    { label: 'Oracle Law(API)', value: 'OracleLaw' },
    { label: 'Larry H Parker(API)', value:'LarryHParker'},
    { label: 'Wilshire Law Firm(API)', value:'WilshireLawFirm'},
    { label: 'EMB(API)', value:'EMB'},
    { label: '10XLaw(API)', value:'10XLaw'},
    { label: 'Cmp Law Group(API)', value:'CmpLawGroup'},
    { label: 'Prospectos (Todos)', value: 'Prospectos' },
    { label: 'Cliente', value: 'Cliente' },
    { label: 'Prospectos (Propios)', value: 'ProspectosPropios' },
    { label: 'Prospectos Operador', value: 'ProspectosOperador' },
    { label: 'Prospectos Calificador', value: 'ProspectosCalificador' },
    { label: 'Whatsapp (Plantillas)', value: 'WhatsappPlantillas' },
  ]);

  const { handleSubmit, control, watch, formState: { errors } } = useForm<Role>({
    defaultValues: role,
    values: role
  });
  const newSwal = Swal.mixin({
    customClass: {
      confirmButton: "button button-success",
      cancelButton: "button button-error",
    },
    buttonsStyling: false,
  });

  const onSubmit = (data: Role) => {
    setLoading(true);
    const access: string[] = data.access!.map((item) => item.value).filter((item) => item !== '');
    newSwal.fire({
      title: "¿Estás seguro?",
      text: "A todos los usuarios que tenga este rol se les aplicará el cambio de permisos",
      showCancelButton: true,
      confirmButtonText: "Si, Actualizar permisos",
      cancelButtonText: "No, Cancelar",
      reverseButtons: true,
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: (arg) => {
        newSwal.showLoading();
        try {
          return Fetch({ 
            url:  `/api/Roles/Update`, 
            body: JSON.stringify({ id: role.id,
              name: data.name,
              description: data.description,
              permissions: access
            }), 
            method: 'POST' 
          });
        }
        catch (e) {
          Swal.showValidationMessage(`Ocurrió un error: ${e}`);
        }
      },
    }).then(async (result) => {
      if(result.isConfirmed){
        if(result.value?.ok){
          newSwal.fire("Listo!", "Se ha guardado correctamente", "success");
          router.push('/Roles')
        }
        else{
          toast.error(
            <SoftBox p={1} display="flex" flexDirection="column">
              <SoftTypography fontWeight="bold" variant="caption">Error</SoftTypography>
              <SoftTypography variant="caption">Hubo un error al guardar</SoftTypography>
            </SoftBox>
          );
        }
      }
    }).catch((error) => {
      toast.error(
        <SoftBox p={1} display="flex" flexDirection="column">
          <SoftTypography fontWeight="bold" variant="caption">Error</SoftTypography>
          <SoftTypography variant="caption">Hubo un error al guardar</SoftTypography>
        </SoftBox>
      );
    }).finally(() => {
      setLoading(false);
    });
  };
  useEffect(() => {
    if (params.name !== undefined && params.name !== '') {
      Fetch({ url: `/api/Roles/${params.name}` }).then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          console.log(data);
          setRole(data);
        }
        else {
          if (response.status === 404) {
            return router.push('/not-found');
          }
          else {
            toast.error(
              <SoftBox p={1} display="flex" flexDirection="column">
                <SoftTypography fontWeight="bold" variant="caption">Error</SoftTypography>
                <SoftTypography variant="caption">Hubo un error al cargar el rol</SoftTypography>
              </SoftBox>
            );
          }
        }
      }).finally(() => {

      })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <SoftBox pt={3} pb={3}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <SoftBox mb={3}>
          <Card>
            <SoftBox p={3} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
              <SoftBox>
                <SoftTypography variant="h5" fontWeight="bold">Editar Rol</SoftTypography>
                <SoftTypography variant="button" fontWeight="regular" color="text"> Editar rol para el acceso del sitio web </SoftTypography>
              </SoftBox>
            </SoftBox>
            <CardContent>
              <Grid container spacing={2}>
                <Grid md={3} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      Nombre
                    </SoftTypography>
                  </SoftBox>
                  <FieldInput control={control} name="name" />
                </Grid>

                <Grid md={3} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      Descripción
                    </SoftTypography>
                  </SoftBox>
                  <FieldInput control={control} name="description" />
                </Grid>
                <Grid md={6} p={1}>
                  <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                    <SoftTypography
                      component="label"
                      variant="caption"
                      fontWeight="bold"
                      textTransform="capitalize"
                    >
                      Accesos
                    </SoftTypography>
                  </SoftBox>
                  {
                    role.id !== '' && (
                      <Grid container spacing={2} ml={0.5}>
                        {
                          sites.map((site, index) => (
                            <Grid md={4} p={1} key={site.value}>
                              <FormControlLabel
                                control={
                                  <FieldCheckbox
                                    control={control}
                                    name={`access.${index}.value`}
                                    value={site.value} 
                                    defaultValue={''}
                                    checked={role.permissions.includes(site.value)}
                                  />
                                }
                                label={
                                  <SoftTypography
                                    variant="caption"
                                    color="dark"
                                    fontWeight="medium"
                                    textTransform="capitalize"
                                  >
                                    {site.label}
                                  </SoftTypography>
                                }
                              />
                            </Grid>
                          ))
                        }
                      </Grid>
                    )
                  }

                </Grid>
                <Grid md={12} p={1}>
                  <SoftBox mt={3} width="100%" display="flex" justifyContent="space-between">
                    <SoftButton color='dark' variant="contained" component={Link} href={`/Roles`}>
                      <ArrowBackIcon />&nbsp;
                      Atrás
                    </SoftButton>
                    <SoftButton color={'info'} variant='contained' type="submit">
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
            </CardContent>
          </Card>
        </SoftBox>
      </form>
    </SoftBox>
  );
};

export default Edit;
