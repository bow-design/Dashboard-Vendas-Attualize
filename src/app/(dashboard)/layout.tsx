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

  // Exibe a tela de carregamento apenas enquanto a autenticação está sendo verificada.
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

  // Se houver um usuário, renderiza o layout do dashboard e o conteúdo.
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

  // Se não estiver carregando e não houver usuário, retorna null enquanto o redirecionamento acontece.
  // O useEffect acima já terá iniciado o redirecionamento.
  return null;
}
