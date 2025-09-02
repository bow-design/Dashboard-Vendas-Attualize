"use client";

import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";

export default function VendedorDetailPage({
  params,
}: {
  params: { name: string };
}) {
  return <SalespersonDetail name={params.name} />;
}
