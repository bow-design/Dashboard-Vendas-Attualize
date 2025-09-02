"use client";

import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Building2, PanelLeft, LogOut } from "lucide-react";
import { useAuth } from "@/context/auth-provider";
import { Button } from "../ui/button";

export function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();


  return (
    <Sidebar collapsible="icon" className="border-r bg-card/50">
      <SidebarHeader className="h-auto justify-center items-center group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:p-2">
        <div className="flex items-center justify-center w-full p-4 group-data-[collapsible=icon]:hidden">
          <div className="flex flex-col items-center select-none">
              <h1 className="text-2xl font-bold text-white uppercase">
                A<span className="text-primary">TT</span>UALIZE
              </h1>
              <p className="text-xs font-thin tracking-[0.2em] text-primary uppercase">
                Esquadrias
              </p>
          </div>
        </div>
         <div className="hidden items-center justify-center w-full p-2 group-data-[collapsible=icon]:flex">
            <div className="flex flex-col items-center select-none">
              <h1 className="text-xl font-bold text-white uppercase">
                A<span className="text-primary">TT</span>
              </h1>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/" isActive={pathname === "/"} tooltip="Dashboard">
              <LayoutDashboard />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/vendedores" isActive={pathname.startsWith("/vendedores")} tooltip="Vendedores">
              <Users />
              <span>Vendedores</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/clientes" isActive={pathname === "/clientes"} tooltip="Clientes">
              <Building2 />
              <span>Clientes</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 flex flex-col gap-2">
          <div className="p-2 rounded-lg group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:text-center">
            <div className="group-data-[collapsible=icon]:hidden">
                <p className="font-semibold text-sm truncate">{user?.email}</p>
                <p className="text-xs text-muted-foreground">Usuário</p>
            </div>
          </div>
           <Button variant="outline" onClick={logout} className="group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:p-0">
             <LogOut className="h-4 w-4" />
             <span className="group-data-[collapsible=icon]:hidden ml-2">Sair</span>
           </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

export function MobileSidebarTrigger() {
    return (
        <SidebarTrigger className="md:hidden flex items-center">
            <PanelLeft size={20} />
        </SidebarTrigger>
    )
}
