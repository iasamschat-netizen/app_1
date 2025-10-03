import { Avatar } from "primereact/avatar";
import { Menu, Menu as MenuType } from "primereact/menu";
import { Menubar } from "primereact/menubar";
import Image from "next/image";
import { useAdminMenuStore } from "@/store/adminMenuStore";
import { useRef } from "react";

export default function Navbar() {

    const menu = useRef<MenuType>(null);
    const userMenuItems = [
        { label: "Sair", icon: "pi pi-sign-out", command: () => { /* ação de logout */ } },
    ];
    const { selectedMenu, setSelectedMenu } = useAdminMenuStore();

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
        <Menubar model={buildMenuItems(setSelectedMenu)} start={start} end={end} />
    );
}