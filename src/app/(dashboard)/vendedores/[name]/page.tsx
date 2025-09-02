"use client";

import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";

interface VendedorDetailPageProps {
  params: { name: string };
}

export default function VendedorDetailPage({ params }: VendedorDetailPageProps) {
  return <SalespersonDetail name={params.name} />;
}
