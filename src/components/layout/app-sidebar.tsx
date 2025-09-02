"use client";

import { usePathname } from "next/navigation";
import { useState, ChangeEvent, useRef } from "react";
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
import { LayoutDashboard, Users, Building2, PanelLeft, Upload, LogOut } from "lucide-react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-provider";
import { Button } from "../ui/button";

export function AppSidebar() {
  const pathname = usePathname();
  const [logo, setLogo] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("Attualize");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user, logout } = useAuth();

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLabelClick = () => {
    fileInputRef.current?.click();
  };


  return (
    <Sidebar collapsible="icon" className="border-r bg-card/50">
      <SidebarHeader className="h-auto justify-center items-center group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:p-2">
        <div className="flex items-center justify-center w-full p-2">
          <input
            type="file"
            id="logo-upload"
            ref={fileInputRef}
            onChange={handleLogoChange}
            className="hidden"
            accept="image/*"
          />
          <Label 
            htmlFor="logo-upload" 
            className="flex flex-col items-center gap-2 cursor-pointer w-full"
            onClick={handleLabelClick}
          >
            <div className="w-16 h-16 rounded-lg bg-muted/50 flex items-center justify-center group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10 transition-all overflow-hidden">
              {logo ? (
                <Image src={logo} alt="Company Logo" width={64} height={64} className="object-contain w-full h-full" />
              ) : (
                <Upload className="h-8 w-8 text-muted-foreground group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:w-6" />
              )}
            </div>
            <span className="font-bold text-lg group-data-[collapsible=icon]:hidden text-center truncate w-full">
              {logo ? 'Trocar Logo' : 'Enviar Logo'}
            </span>
          </Label>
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
          <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted">
            <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                <Image src="https://picsum.photos/100/100" width={40} height={40} alt="User Avatar" data-ai-hint="user avatar" />
            </div>
            <div className="group-data-[collapsible=icon]:hidden">
                <p className="font-semibold text-sm">{user?.email}</p>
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
