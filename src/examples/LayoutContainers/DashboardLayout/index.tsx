'use client';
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

import { useEffect } from "react";

// react-router-dom components
import { usePathname } from 'next/navigation'
//Library
import { Toaster, toast } from "sonner";


// Soft UI Dashboard PRO React components
import SoftBox from "@/components/SoftBox";
import SoftTypography from "@/components/SoftTypography";

// Soft UI Dashboard PRO React context
import useSoftUIStore from "@/store/softUIStore";
import useSignalRStore from "@/store/signalRStore";
import useSmsStore from "@/store/smsStore";
import useWhatsappStore from "@/store/whatsappStore";
import { Message, Whatsapp } from "@/models";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { setLayout, miniSidenav } = useSoftUIStore();
  const { connection, startConnection, setUser } = useSignalRStore();
  const { clear, insertMessageWebhook } = useSmsStore();
  const { clear: clearWhatsapp, insertWhatsappWebhook } = useWhatsappStore();
  const pathname = usePathname();

  useEffect(() => {
    setLayout("dashboard");
    if (pathname === "/Mensajes") {
      clear();
      clearWhatsapp();
    }
  }, [pathname, clear, clearWhatsapp, setLayout]);
  useEffect(() => {
    if (connection == null) {
      startConnection();
    }
  }, [connection, startConnection]);
  useEffect(() => {
    if (connection === null) return;

    connection.on('UserConnected', (users) => {
      setUser(users);
    });
    
    connection.on('SendSms', (message: Message) => {
      insertMessageWebhook(message);
    });

    connection.on('SendWhatsapp', (message: Whatsapp) => {
      insertWhatsappWebhook(message);      
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connection ]);
  return (
    <SoftBox
      sx={({ breakpoints, transitions, functions: { pxToRem } }: any) => ({
        p: 3,
        position: "relative",

        [breakpoints.up("xl")]: {
          marginLeft: miniSidenav ? pxToRem(120) : pxToRem(274),
          transition: transitions.create(["margin-left", "margin-right"], {
            easing: transitions.easing.easeInOut,
            duration: transitions.duration.standard,
          }),
        },
      })}
    >
      {children}
      <Toaster richColors />
    </SoftBox>
  );
}

export default DashboardLayout;
