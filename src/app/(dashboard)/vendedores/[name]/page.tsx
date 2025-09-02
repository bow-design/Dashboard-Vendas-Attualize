
import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";
import { getSalespeople } from "@/lib/data-fetching";


// Esta função é necessária para o build estático (output: 'export')
export async function generateStaticParams() {
  try {
    const salespeople = await getSalespeople();
    return salespeople.map((salesperson) => ({
      name: encodeURIComponent(salesperson.name),
    }));
  } catch (error) {
    console.error("Failed to generate static params:", error);
    return [];
  }
}

// Isso garante que, se um vendedor for adicionado após o build, a página tente ser gerada dinamicamente.
// Para um site puramente estático, isso pode não ser necessário, mas é uma boa prática.
export const dynamicParams = true;


export default function VendedorDetailPage({ params }: { params: { name: string } }) {
  return <SalespersonDetail name={params.name} />;
}
