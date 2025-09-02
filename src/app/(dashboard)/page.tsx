"use client";

import { StatsCards } from "@/components/dashboard/stats-cards";
import { ClientList } from "@/components/dashboard/client-list";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { TopSalespeople } from "@/components/dashboard/top-salespeople";
import { MobileSidebarTrigger } from "@/components/layout/app-sidebar";
import { useAppContext } from "@/context/app-provider";
import type { ClientStatus } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { AppProvider } from "@/context/app-provider";

function DashboardContent() {
  const { clients, loading } = useAppContext();

  const getStatusCounts = () => {
    return clients.reduce(
      (acc, client) => {
        acc[client.status] = (acc[client.status] || 0) + 1;
        return acc;
      },
      {} as Record<ClientStatus, number>
    );
  };
  
  const statusCounts = getStatusCounts();

  const renderSkeletons = () => (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4 md:space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-28" />
                ))}
            </div>
            <Skeleton className="h-96" />
        </div>
        <div className="space-y-4 md:space-y-8">
            <Skeleton className="h-80" />
            <Skeleton className="h-64" />
        </div>
    </div>
  )

  return (
    <div className="flex min-h-screen w-full flex-col bg-transparent">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b border-border/20 bg-transparent px-4 md:px-6 z-10 backdrop-blur-sm">
        <MobileSidebarTrigger />
        <div className="flex-1">
          <h1 className="font-semibold text-xl text-foreground">
            PERFORMANCE DE VENDAS
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {loading ? renderSkeletons() : (
            <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4 md:space-y-8">
                <StatsCards statusCounts={statusCounts} />
                <ClientList />
              </div>
              <div className="space-y-4 md:space-y-8">
                <SalesChart />
                <TopSalespeople />
              </div>
            </div>
        )}
      </main>
    </div>
  );
}


export default function DashboardPage() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  )
}
