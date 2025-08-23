import type { Sensor, SensorType } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TestTube2, Waves, Filter, Gauge, AlertCircle, CheckCircle2, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const sensorIcons: Record<SensorType, React.ElementType> = {
  ph: TestTube2,
  turbidity: Waves,
  tds: Filter,
  water_flow: Gauge,
};

const statusColors = {
  normal: "text-green-500",
  warning: "text-yellow-500",
  danger: "text-red-500",
  unknown: "text-gray-500"
};

const statusIcons = {
    normal: CheckCircle2,
    warning: AlertCircle,
    danger: AlertCircle,
    unknown: HelpCircle
}

export function SensorCard({ sensor }: { sensor: Sensor }) {
  const Icon = sensorIcons[sensor.type];
  const StatusIcon = statusIcons[sensor.status];

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{sensor.name}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">{sensor.value}</div>
        <p className="text-xs text-muted-foreground">{sensor.unit}</p>
        <div className={cn("mt-4 flex items-center text-sm", statusColors[sensor.status])}>
          <StatusIcon className="h-4 w-4 mr-1" />
          <span>{sensor.status.charAt(0).toUpperCase() + sensor.status.slice(1)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
