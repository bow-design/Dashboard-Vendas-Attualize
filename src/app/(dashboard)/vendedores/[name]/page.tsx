"use client";

import { AppProvider } from "@/context/app-provider";
import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";
import { getDocs, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";

// A função generateStaticParams busca os dados no momento do build
export async function generateStaticParams() {
  try {
    const salespeopleCol = collection(db, 'salespeople');
    const salespeopleSnapshot = await getDocs(salespeopleCol);

    if (salespeopleSnapshot.empty) {
      console.warn("Nenhum vendedor encontrado no banco de dados para gerar páginas estáticas.");
      return [];
    }

    const paths = salespeopleSnapshot.docs.map(doc => ({
      name: encodeURIComponent(doc.data().name),
    }));

    return paths;
  } catch (error) {
    console.error("Erro ao buscar vendedores para generateStaticParams:", error);
    // Retorna um array vazio em caso de erro para não quebrar o build
    return [];
  }
}


export default function VendedorDetailPage({ params }: { params: { name: string } }) {
  return (
    <AppProvider>
      <SalespersonDetail name={params.name} />
    </AppProvider>
  );
}
