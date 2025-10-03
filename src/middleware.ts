import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { User } from './models';
import { Route } from './models/Route';
const routes = [
  {
    name: "inicio",
    href: "/",
    permissions: [
      'Mensajes',
      'ListaNegra',
      'Grupos',
      'Email',
      'Campanas',
      'Usuarios',
      'Companias',
      'Telefonos',
      'Roles',
      'Configuracion',
      'AA',
      'AAPropios',
      'PI',
      'PIPropios',
      'WC',
      'WCPropios',
      'Lead',
      'LeadPropios',
      'BroadwayLaw',
      'SweetJames',
      'LarryHParker',
      'Prospectos',
      'ProspectosPropios',
      'WhatsappPlantillas'
    ]
  },
  {
    name: "Mensajes",
    href: "/Mensajes",
    permissions: ['Mensajes']
  },
  {
    name: "Lista Negra",
    href: "/ListaNegra",
    permissions: ["ListaNegra"],
  },
  {
    name: "Grupos",
    href: "/Grupos",
    permissions: ["Grupos"],
  },
  {
    name: "Email",
    href: "/Email",
    permissions: ["Email"],
  },
  {
    name: "AA",
    href: "/CRM/AA",
    permissions: ["AA", "AAPropios"],
  },
  {
    name: "PI",
    href: "/CRM/PI",
    permissions: ["PI", "PIPropios"],
  },
  {
    name: "WC",
    href: "/CRM/WC",
    permissions: ["WC", "WCPropios"],
  },
  {
    name: "Lead",
    href: "/CRM/Lead",
    permissions: ["Lead", "LeadPropios"],
  },
  {
    name: "Prospectos",
    href: "/CRM/Prospectos",
    permissions: ["Prospectos", "ProspectosPropios"],
  },
  {
    name: "Campañas",
    href: "/Campanas",
    permissions: ["Campanas"],
  },
  {
    name: "Usuarios",
    href: "/Usuarios",
    permissions: ["Usuarios"],
  },
  {
    name: "Compañías",
    href: "/Companias",
    permissions: ["Companias"],
  },
  {
    name: "Teléfonos",
    href: "/Telefonos",
    permissions: ["Telefonos"],
  },
  {
    name: "Roles",
    href: "/Roles",
    permissions: ["Roles"],
  },
  {
    name: "Whatsapp Plantillas",
    href: "/WhatsappPlantillas",
    permissions: ["WhatsappPlantillas"],
  },
  {
    name: "Configuración",
    href: "/Configuracion",
    permissions: ["Configuracion"],
  },
  {
    name: "Categories",
    href: "/Admin/categories",
    permissions: ["Configuracion"],
  },
  {
    name: "Configurar Columnas",
    href: "/Admin/column-metadata",
    permissions: ["Configuracion"],
  },
  {
    name: "Cliente",
    href: "/Cliente",
    permissions: ["Cliente", "Clients", "Client", "Configuracion"],
  },
];

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  const jwt: string | undefined = request.cookies.get('jwt')?.value;
  const userJson: string | undefined = request.cookies.get('user')?.value;
  if (userJson == undefined && !request.nextUrl.pathname.startsWith('/Auth/Login')) {
    const url = request.nextUrl.clone()
    url.pathname = '/Auth/Login'
    return NextResponse.redirect(url);
  }
  if (jwt === undefined && userJson == undefined && !request.nextUrl.pathname.startsWith('/Auth/Login')) {
    const url = request.nextUrl.clone()
    url.pathname = '/Auth/Login'
    return NextResponse.redirect(url);
  }
  if (userJson != undefined && jwt == undefined && !request.nextUrl.pathname.startsWith('/Auth/Lock')) {
    const url = request.nextUrl.clone()
    url.pathname = '/Auth/Lock'
    return NextResponse.redirect(url);
  }
  // Allow-list some routes after auth (no permission gate): error pages, auth pages, sounds
  if (
    request.nextUrl.pathname.startsWith('/404') ||
    request.nextUrl.pathname.startsWith('/unauthorized') ||
    request.nextUrl.pathname == '/' ||
    request.nextUrl.pathname.startsWith('/Auth/Lock') ||
    request.nextUrl.pathname.startsWith('/Auth/Login') ||
    request.nextUrl.pathname.startsWith('/sounds')
  ) {
    return NextResponse.next();
  }

  // If no user cookie, skip permission validation (handled by auth checks above)
  if (userJson === undefined) {
    return NextResponse.next();
  }
  const user: User = JSON.parse(userJson!) as User;
  /*
  const response = await fetch(`${process.env.URL_API}/api/Access/All`, {
    headers: {
      'Authorization': `Bearer ${jwt ?? ""}`
    }
  });
  if (!response.ok) {
    const url = request.nextUrl.clone();
    return NextResponse.redirect(new URL('/unauthorized', url));
  }
  const routes: Access[] = await response.json();*/

  //console.log(routes);
  //console.log(request.nextUrl.pathname);
  const filter = routes.filter(route => route.href && route.href !== '/' && request.nextUrl.pathname.startsWith(route.href));
  //console.log(filter);
  if (filter.length == 0) {
    const url = request.nextUrl.clone()
    //url.pathname = '/404'
    return NextResponse.redirect(new URL('/unauthorized', url));
  }
  const isAnyElementPresent = user.role?.permissions.some(element => filter[0].permissions.includes(element));
  if (!isAnyElementPresent) {
    const url = request.nextUrl.clone()
    //url.pathname = '/404'    
    return NextResponse.redirect(new URL('/unauthorized', url));
  }
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
