import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { topSalespeople } from "@/lib/data";

export function TopSalespeople() {
  return (
    <Card className="bg-gradient-to-br from-accent/90 to-accent text-accent-foreground">
      <CardHeader>
        <CardTitle>Top Vendedores</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topSalespeople.map((salesperson) => (
            <div key={salesperson.name} className="flex items-center gap-4">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`https://i.pravatar.cc/40?u=${salesperson.name}`} alt={salesperson.name} data-ai-hint="person avatar" />
                <AvatarFallback>
                  {salesperson.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="grid gap-0.5">
                <p className="text-sm font-medium">{salesperson.name}</p>
              </div>
              <p className="ml-auto text-sm font-semibold">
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
