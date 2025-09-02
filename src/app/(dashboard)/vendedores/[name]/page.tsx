import { AppProvider } from "@/context/app-provider";
import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import type { Salesperson } from "@/lib/types";

// Server Component: Fetches data for generating static paths
// and renders the client component to display the details.

export async function generateStaticParams() {
  try {
    const salespeopleSnapshot = await getDocs(collection(db, "salespeople"));
    if (salespeopleSnapshot.empty) {
      console.warn("Nenhum vendedor encontrado para gerar páginas estáticas.");
      return [];
    }
    const salespeople = salespeopleSnapshot.docs.map(
      (doc) => ({ ...doc.data(), id: doc.id } as Salesperson)
    );
    return salespeople.map((salesperson) => ({
      name: encodeURIComponent(salesperson.name),
    }));
  } catch (error) {
    console.error("Erro ao buscar vendedores para generateStaticParams:", error);
    // Return an empty array on error to prevent build failure,
    // pages will be generated on-demand if fallback is enabled, or 404.
    return [];
  }
}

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
