import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";
import { AppProvider } from "@/context/app-provider";

export default function VendedorDetailPage({ params }: { params: { name: string } }) {
  return (
    <AppProvider>
      <SalespersonDetail name={params.name} />
    </AppProvider>
  );
}
