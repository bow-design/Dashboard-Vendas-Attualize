import { Trophy, BarChart2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { topSalespeople } from "@/lib/data";
import { cn } from "@/lib/utils";

export function TopSalespeople() {
  const getTrophyColor = (index: number) => {
    if (index === 0) return "text-yellow-400";
    if (index === 1) return "text-gray-400";
    if (index === 2) return "text-yellow-600";
    return "text-muted-foreground";
  };

  return (
    <Card className="bg-gradient-to-br from-orange-500/20 to-orange-700/10">
      <CardHeader className="flex flex-row items-center gap-2">
        <BarChart2 className="h-5 w-5 text-primary" />
        <CardTitle className="text-base font-bold">TOP VENDEDORES</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-4 items-center text-xs text-muted-foreground px-4">
            <span className="col-span-2">Vendedor</span>
            <span className="text-right">Faturamento</span>
            <span className="text-right">% Meta</span>
          </div>
          {topSalespeople.slice(0, 3).map((salesperson, index) => (
            <div
              key={salesperson.name}
              className="grid grid-cols-4 items-center gap-2 bg-muted/30 p-2 rounded-lg"
            >
              <div className="col-span-2 flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={`https://i.pravatar.cc/40?u=${salesperson.name}`}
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
              <div className="flex items-center justify-end gap-2 text-right">
                <div className={cn("h-2 w-2 rounded-full", salesperson.sales > 30000 ? "bg-green-500" : "bg-red-500" )}></div>
                <span className="text-sm font-semibold">
                    {salesperson.sales > 30000 ? '138%' : '98%'}
                </span>
              </div>

            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
