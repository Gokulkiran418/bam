import React from "react";
// Soft UI Dashboard PRO React icons
import Shop from "@/examples/Icons/Shop";
import SettingsIcon from "@/examples/Icons/Settings";
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from "@mui/icons-material/Business";
import PhoneIcon from "@mui/icons-material/Phone";
import NoAccountsIcon from "@mui/icons-material/NoAccounts";
import SmsIcon from "@mui/icons-material/Sms";
import GroupsIcon from "@mui/icons-material/Groups";
import EmailIcon from "@mui/icons-material/Email";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import LockIcon from '@mui/icons-material/Lock';
import AssignmentIcon from '@mui/icons-material/Assignment';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CategoryIcon from '@mui/icons-material/Category';
import Icon from '@mui/material/Icon';

export interface IRoute {
  type?: "collapse" | "title" | "divider";
  name?: string;
  key: string;
  icon?: React.ReactNode;
  collapse?: IRoute[];
  href?: string;
  title?: string;
  noCollapse?: boolean;
  permissions: string[];
}

const routes: IRoute[] = [
  {
    type: "collapse",
    name: "inicio",
    key: "Home", 
    href: "/",
    icon: <Icon className="material-icons">home</Icon>,
    noCollapse: true,
    permissions: [
      'Mensajes', 'ListaNegra', 'Grupos', 'Email', 'Campanas', 
      'Usuarios', 'Companias', 'Telefonos', 'Roles', 'Configuracion',
      'AA', 'AAPropios', 'PI', 'PIPropios', 'WC', 'WCPropios',
      'Lead', 'LeadPropios', 'BroadwayLaw', 'SweetJames', 
      'WhatsappPlantillas', 'Cliente', 'Clients',
    ]
  },
  {
    type: "collapse",
    name: "Mensajes",
    key: "Mensajes",
    href: "/Mensajes",
    icon: <SmsIcon />,
    noCollapse: true,
    permissions: ['Mensajes']
  },
  {
    type: "collapse",
    name: "Lista Negra",
    key: "ListaNegra",
    href: "/ListaNegra",
    icon: <NoAccountsIcon />,
    noCollapse: true,
    permissions: ['ListaNegra']
  },
  {
    type: "collapse",
    name: "Grupos",
    key: "Grupos",
    href: "/Grupos",
    icon: <GroupsIcon />,
    noCollapse: true,
    permissions: ['Grupos']
  },
  {
    type: "collapse",
    name: "Email",
    key: "Email",
    href: "/Email",
    icon: <EmailIcon />,
    noCollapse: true,
    permissions: ['Email']
  },
  // Add Clients before CRM divider
  {
    type: "collapse",
    name: "Cliente",
    key: "Cliente",
    href: "/Cliente",
    icon: <PersonIcon fontSize="small" />,
    noCollapse: true,
    permissions: ['Cliente', 'Clients', 'Configuracion']
  },
  { 
    type: "divider", 
    key: "divider-crm", 
    permissions: ["crm", "PI", "PIPropios", "AA", "AAPropios", "WC", "WCPropios", "Lead", "LeadPropios"] 
  },
  {
    type: "collapse",
    name: "CRM",
    key: "CRM",
    icon: <AssignmentIcon />,
    permissions: ["crm", "PI", "PIPropios", "AA", "AAPropios", "WC", "WCPropios", "Lead", "LeadPropios", "Prospectos", 'ProspectosPropios'],
    collapse: [
      {
        name: "AA",
        key: "AA",
        href: "/CRM/AA",
        permissions: ['AA', 'AAPropios']
      },
      {
        name: "PI",
        key: "PI",
        href: "/CRM/PI",
        permissions: ['PI', 'PIPropios']
      },
      {
        name: "WC",
        key: "WC",
        href: "/CRM/WC",
        permissions: ['WC', 'WCPropios']
      },
      {
        name: "Lead",
        key: "Lead",
        href: "/CRM/Lead",
        permissions: ['Lead', 'LeadPropios']
      },
      {
        name: "Prospectos",
        key: "Prospectos",
        href: "/CRM/Prospectos",
        permissions: ["Prospectos", 'ProspectosPropios']
      }
    ]
  },
  { type: "divider", key: "divider-masivos", permissions: ["Campanas"] },
  { type: "title", title: "Masivos", key: "title-masivos", permissions: ["Campanas"] },
  {
    type: "collapse",
    name: "Campañas",
    key: "Campanas",
    href: "/Campanas",
    icon: <AutoGraphIcon />,
    noCollapse: true,
    permissions: ['Campanas']
  },
  { type: "divider", key: "divider-admin", permissions: ["Usuarios", "Companias", "Telefonos", "Roles", "Configuracion"] },
  { type: "title", title: "Administración", key: "title-admin", permissions: ["Usuarios", "Companias", "Telefonos", "Roles", "Configuracion"] },
  {
    type: "collapse",
    name: "Usuarios",
    key: "Usuarios",
    href: "/Usuarios",
    icon: <PersonIcon />,
    noCollapse: true,
    permissions: ['Usuarios']
  },
  {
    type: "collapse",
    name: "Compañías",
    key: "Companias",
    href: "/Companias",
    icon: <BusinessIcon />,
    noCollapse: true,
    permissions: ['Companias']
  },
  {
    type: "collapse",
    name: "Teléfonos",
    key: "Telefonos",
    href: "/Telefonos",
    icon: <PhoneIcon />,
    noCollapse: true,
    permissions: ['Telefonos']
  },
  {
    type: "collapse",
    name: "Roles",
    key: "Roles",
    href: "/Roles",
    icon: <LockIcon />,
    noCollapse: true,
    permissions: ['Roles']
  },
  {
    type: "collapse",
    name: "Whatsapp Plantillas",
    key: "WhatsappPlantillas",
    href: "/WhatsappPlantillas",
    icon: <WhatsAppIcon />,
    noCollapse: true,
    permissions: ['WhatsappPlantillas']
  },
  {
    type: "collapse",
    name: "Categories",
    key: "Categories",
    href: "/Admin/categories",
    icon: <CategoryIcon />,
    noCollapse: true,
    permissions: ['Configuracion'] // Admin permission required
  },
  {
    type: "collapse",
    name: "Configuración",
    key: "Configuracion",
    href: "/Configuracion",
    icon: <SettingsIcon />,
    noCollapse: true,
    permissions: ['Configuracion']
  },
];

export default routes;