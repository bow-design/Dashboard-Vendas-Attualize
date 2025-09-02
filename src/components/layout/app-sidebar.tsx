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
import { LayoutDashboard, Users, User, MapPin, Building2, PanelLeft } from "lucide-react";
import Image from "next/image";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r bg-card/50">
      <SidebarHeader className="h-16 justify-center items-center group-data-[collapsible=icon]:h-12 group-data-[collapsible=icon]:p-0">
        <div className="flex items-center gap-2 p-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-8 w-8 text-primary group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:w-6 transition-all">
                <rect width="256" height="256" fill="none"></rect>
                <path d="M45.1,182.9l40-40a23.9,23.9,0,0,1,33.9,0l40,40a23.9,23.9,0,0,1,0,33.9l-40,40a23.9,23.9,0,0,1-33.9,0Z" opacity="0.2"></path>
                <path d="M136,120,96,80,56,120l40,40Z" opacity="0.2"></path><line x1="184" y1="224" x2="184" y2="32" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></line>
                <path d="M45.1,182.9l40-40a23.9,23.9,0,0,1,33.9,0l40,40a23.9,23.9,0,0,1,0,33.9l-40,40a23.9,23.9,0,0,1-33.9,0Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
                <path d="M136,120,96,80,56,120l40,40Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
            </svg>
            <span className="font-bold text-xl group-data-[collapsible=icon]:hidden">Attualize</span>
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
            <SidebarMenuButton href="/vendedores" isActive={pathname === "/vendedores"} tooltip="Vendedores">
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
          <SidebarMenuItem>
            <SidebarMenuButton href="/cidades" isActive={pathname === "/cidades"} tooltip="Cidades">
              <MapPin />
              <span>Cidades</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
          <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted">
            <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                <Image src="https://picsum.photos/100/100" width={40} height={40} alt="User Avatar" data-ai-hint="user avatar" />
            </div>
            <div className="group-data-[collapsible=icon]:hidden">
                <p className="font-semibold text-sm">Usuário</p>
                <p className="text-xs text-muted-foreground">empresa@email.com</p>
            </div>
          </div>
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
