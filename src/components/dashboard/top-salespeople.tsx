import { Medal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { topSalespeople } from "@/lib/data";

export function TopSalespeople() {
  const topThree = topSalespeople.slice(0, 3);

  const getMedalColor = (index: number) => {
    if (index === 0) return "text-yellow-400";
    if (index === 1) return "text-gray-400";
    if (index === 2) return "text-yellow-600";
    return "text-muted-foreground";
  };

  return (
    <Card className="bg-gradient-to-br from-accent/90 to-accent text-accent-foreground">
      <CardHeader>
        <CardTitle>Top 3 Vendedores do Mês</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {topThree.map((salesperson, index) => (
            <div key={salesperson.name} className="flex items-center gap-4">
              <Medal className={`h-6 w-6 ${getMedalColor(index)}`} />
              <Avatar className="h-10 w-10">
                <AvatarImage src={`https://i.pravatar.cc/40?u=${salesperson.name}`} alt={salesperson.name} data-ai-hint="person avatar" />
                <AvatarFallback>
                  {salesperson.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{salesperson.name}</p>
                <p className="text-xs opacity-80">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(salesperson.sales)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
