"use client";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppProvider } from "@/context/app-provider";
import { useAuth } from "@/context/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Se o carregamento terminou e não há usuário, redireciona para o login.
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  // Exibe o skeleton de carregamento apenas enquanto a autenticação está sendo verificada.
  // Se não houver usuário, o useEffect acima cuidará do redirecionamento.
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }

  // Se o carregamento terminou E há um usuário, renderiza o layout e o conteúdo.
  // Se não houver usuário, o useEffect já terá iniciado o redirecionamento, 
  // mas precisamos de um retorno para evitar renderizar o children para um usuário nulo.
  if (user) {
    return (
      <AppProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>{children}</SidebarInset>
        </SidebarProvider>
      </AppProvider>
    );
  }

  // Enquanto redireciona, podemos mostrar a mesma tela de carregamento
  // ou simplesmente null para evitar um flash de conteúdo.
   return (
      <div className="flex h-screen w-full items-center justify-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
}
