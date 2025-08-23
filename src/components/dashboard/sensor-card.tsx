import type { Sensor, SensorType, SensorStatus } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TestTube2, Waves, Filter, Gauge, AlertCircle, CheckCircle2, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const sensorIcons: Record<SensorType, React.ElementType> = {
  ph: TestTube2,
  turbidity: Waves,
  tds: Filter,
  water_flow: Gauge,
};

const statusColors: Record<SensorStatus, string> = {
  normal: "text-green-600",
  warning: "text-yellow-600",
  danger: "text-red-600",
  unknown: "text-gray-500"
};

const statusRingColors: Record<SensorStatus, string> = {
  normal: "ring-green-600/20",
  warning: "ring-yellow-600/20",
  danger: "ring-red-600/20",
  unknown: "ring-gray-500/20"
}

const statusIcons: Record<SensorStatus, React.ElementType> = {
    normal: CheckCircle2,
    warning: AlertCircle,
    danger: AlertCircle,
    unknown: HelpCircle
}

export function SensorCard({ sensor }: { sensor: Sensor }) {
  const Icon = sensorIcons[sensor.type];
  const StatusIcon = statusIcons[sensor.status];

  return (
    <Card className={cn(
        "shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out ring-1 ring-black/5",
        "dark:ring-white/10"
      )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{sensor.name}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">{sensor.value}</div>
        <p className="text-xs text-muted-foreground">{sensor.unit}</p>
         <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className={cn(
                        "mt-4 flex items-center text-sm font-semibold ring-2 rounded-full px-3 py-1 w-fit",
                         statusColors[sensor.status],
                         statusRingColors[sensor.status],
                         sensor.reason && "cursor-help"
                         )}>
                      <StatusIcon className="h-4 w-4 mr-1.5" />
                      <span>{sensor.status.charAt(0).toUpperCase() + sensor.status.slice(1)}</span>
                    </div>
                </TooltipTrigger>
                {sensor.reason && (
                    <TooltipContent>
                        <p>{sensor.reason}</p>
                    </TooltipContent>
                )}
            </Tooltip>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
