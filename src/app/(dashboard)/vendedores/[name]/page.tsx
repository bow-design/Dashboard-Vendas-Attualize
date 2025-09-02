import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";
import { AppProvider } from "@/context/app-provider";
import { getSalespeople } from "@/lib/data-fetching";

export async function generateStaticParams() {
  const salespeople = await getSalespeople();
  return salespeople.map((salesperson) => ({
    name: encodeURIComponent(salesperson.name),
  }));
}

export default function VendedorDetailPage({ params }: { params: { name: string } }) {
  return (
    <AppProvider>
      <SalespersonDetail name={params.name} />
    </AppProvider>
  );
}
