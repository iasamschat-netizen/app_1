"use client";

import { Menubar } from "primereact/menubar";
import Image from "next/image";
import { Menu } from "primereact/menu";
import type { Menu as MenuType } from "primereact/menu";
import { Avatar } from "primereact/avatar";
import React, { useRef } from "react";
import { useAdminMenuStore } from "@/store/adminMenuStore";

const buildMenuItems = (setSelectedMenu: (menu: string) => void) => [
  { label: "Administradores", icon: "pi pi-fw pi-user-edit", command: () => setSelectedMenu("Administradores") },
  { label: "Cargos", icon: "pi pi-fw pi-briefcase", command: () => setSelectedMenu("Cargos") },
  {
    label: "Clientes",
    icon: "pi pi-fw pi-users",
    items: [
      { label: "Clientes", icon: "pi pi-fw pi-users", command: () => setSelectedMenu("Clientes") },
      { label: "Clientes Corporativos", icon: "pi pi-fw pi-building", command: () => setSelectedMenu("Clientes Corporativos") },
    ],
    command: () => setSelectedMenu("Clientes"),
  },
  { label: "Assinaturas", icon: "pi pi-fw pi-id-card", command: () => setSelectedMenu("Assinaturas") },
  { label: "Faturas", icon: "pi pi-fw pi-credit-card", command: () => setSelectedMenu("Faturas") },
  { label: "Planos", icon: "pi pi-fw pi-th-large", command: () => setSelectedMenu("Planos") },
  { label: "Cupons", icon: "pi pi-fw pi-ticket", command: () => setSelectedMenu("Cupons") },
  { label: "Notificações", icon: "pi pi-fw pi-bell", command: () => setSelectedMenu("Notificações") },
  { label: "Nomes", icon: "pi pi-fw pi-tag", command: () => setSelectedMenu("Nomes") },
  { label: "Indicadores", icon: "pi pi-fw pi-chart-bar", command: () => setSelectedMenu("Indicadores") },
  { label: "Notificações", icon: "pi pi-fw pi-bell", command: () => setSelectedMenu("Notificações") },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const menu = useRef<MenuType>(null);
  const userMenuItems = [
    { label: "Sair", icon: "pi pi-sign-out", command: () => { /* ação de logout */ } },
  ];

  const { selectedMenu, setSelectedMenu } = useAdminMenuStore();

  const start = (
    <Image src="/pocket.svg" alt="Pocket Logo" width={40} height={32} style={{ marginRight: 12 }} />
  );

  const end = (
    <>
      <Avatar
        icon="pi pi-user"
        shape="circle"
        style={{ cursor: "pointer" }}
        onClick={e => menu.current?.toggle(e)}
      />
      <Menu model={userMenuItems} popup ref={menu} id="user_menu" />
    </>
  );

    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Menubar model={buildMenuItems(setSelectedMenu)} start={start} end={end} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start" }}>
          <h2 style={{ margin: "32px 0 24px 0" }}>{selectedMenu}</h2>
          <div style={{ width: "100%", maxWidth: "80%" }}>
            {children}
          </div>
        </div>
        <footer style={{ textAlign: "center", padding: "16px 0", color: "#888", fontSize: 14 }}>
          © {new Date().getFullYear()} Pocket Jurídico. Todos os direitos reservados.
        </footer>
      </div>
    );
}
