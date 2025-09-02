import { Trophy, BarChart2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/context/app-provider";

export function TopSalespeople() {
  const { topSalespeople } = useAppContext();

  const getTrophyColor = (index: number) => {
    if (index === 0) return "text-yellow-400";
    if (index === 1) return "text-gray-300";
    if (index === 2) return "text-yellow-600";
    return "text-transparent";
  };

  return (
    <Card className="bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 text-white">
      <CardHeader className="flex flex-row items-center gap-2">
        <BarChart2 className="h-5 w-5 text-white" />
        <CardTitle className="text-base font-bold text-white">TOP VENDEDORES</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-3 items-center text-xs px-4 font-semibold">
            <span className="col-span-2">Vendedor</span>
            <span className="text-right">Faturamento</span>
          </div>
          {topSalespeople.slice(0, 3).map((salesperson, index) => (
            <div
              key={salesperson.name}
              className="grid grid-cols-3 items-center gap-2 bg-white/20 p-2 rounded-lg"
            >
              <div className="col-span-2 flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={salesperson.avatar}
                    alt={salesperson.name}
                    data-ai-hint="person avatar"
                  />
                  <AvatarFallback>
                    {salesperson.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{salesperson.name}</span>
                    <Trophy className={cn("h-4 w-4", getTrophyColor(index))} />
                </div>
              </div>

              <p className="text-sm font-semibold text-right">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(salesperson.sales)}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
