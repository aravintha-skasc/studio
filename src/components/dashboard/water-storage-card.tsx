import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

interface WaterStorageCardProps {
    title: string;
    value: number;
    unit: string;
    description: string;
}

export function WaterStorageCard({ title, value, unit, description }: WaterStorageCardProps) {
  const isPercentage = unit === "%";
  const displayValue = isPercentage ? value.toFixed(1) : value.toLocaleString('en-US');

  return (
    <Card className={cn(
        "shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out ring-1 ring-black/5",
        "dark:ring-white/10 col-span-2"
      )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
        <Droplets className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-5xl font-bold">{displayValue}{isPercentage && <span className="text-3xl font-semibold">{unit}</span>}</div>
        {!isPercentage && <p className="text-sm text-muted-foreground">{unit}</p>}
        <CardDescription className="mt-2 text-xs">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
