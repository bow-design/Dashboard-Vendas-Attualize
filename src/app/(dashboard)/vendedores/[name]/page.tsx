"use client";

import { AppProvider } from "@/context/app-provider";
import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";

export default function VendedorDetailPage({
  params,
}: {
  params: { name: string };
}) {
  return (
    <AppProvider>
      <SalespersonDetail name={params.name} />
    </AppProvider>
  );
}
