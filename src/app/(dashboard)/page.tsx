import { StatsCards } from "@/components/dashboard/stats-cards";
import { ClientList } from "@/components/dashboard/client-list";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { TopSalespeople } from "@/components/dashboard/top-salespeople";
import { MobileSidebarTrigger } from "@/components/layout/app-sidebar";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-10">
        <MobileSidebarTrigger />
        <div className="flex-1">
            <h1 className="font-semibold text-xl">Clientes Attualize</h1>
            <p className="text-sm text-muted-foreground">Situação clientes</p>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <StatsCards />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ClientList />
          </div>
          <div className="space-y-4">
            <SalesChart />
            <TopSalespeople />
          </div>
        </div>
      </main>
    </div>
  );
}
