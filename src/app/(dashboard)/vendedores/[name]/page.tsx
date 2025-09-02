import { AppProvider } from "@/context/app-provider";
import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";
import { getDocs, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function generateStaticParams() {
  try {
    const salespeopleCol = collection(db, 'salespeople');
    const salespeopleSnapshot = await getDocs(salespeopleCol);

    if (salespeopleSnapshot.empty) {
      console.warn("Nenhum vendedor encontrado para gerar páginas estáticas.");
      return [];
    }

    const paths = salespeopleSnapshot.docs.map(doc => ({
      name: encodeURIComponent(doc.data().name),
    }));

    return paths;
  } catch (error) {
    console.error("Erro ao buscar vendedores para generateStaticParams:", error);
    return [];
  }
}


export default function VendedorDetailPage({ params }: { params: { name: string } }) {
  // O nome já vem decodificado do `params` pelo Next.js
  return (
    <AppProvider>
      <SalespersonDetail name={params.name} />
    </AppProvider>
  );
}
