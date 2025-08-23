'use client';

import { useEffect, useState } from 'react';
import type { Sensor } from "@/lib/types";
import { SensorCard } from "./sensor-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Skeleton } from "@/components/ui/skeleton";

const chartData = [
  { month: "January", alerts: 10 },
  { month: "February", alerts: 15 },
  { month: "March", alerts: 8 },
  { month: "April", alerts: 20 },
  { month: "May", alerts: 12 },
  { month: "June", alerts: 5 },
]

const chartConfig = {
  alerts: {
    label: "Alerts",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function DashboardTab() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSensors = async () => {
      try {
        const response = await fetch('/api/sensors/latest');
        const data = await response.json();
        setSensors(data);
      } catch (error) {
        console.error("Failed to fetch sensor data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSensors();
    const interval = setInterval(fetchSensors, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
             <Card key={index} className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-5 w-5" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-10 w-1/2 mb-2" />
                    <Skeleton className="h-3 w-1/4" />
                    <div className="mt-4 flex items-center">
                        <Skeleton className="h-4 w-4 mr-1 rounded-full" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                </CardContent>
            </Card>
          ))
        ) : (
          sensors.map(sensor => (
            <SensorCard key={sensor.id} sensor={sensor} />
          ))
        )}
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Alerts Overview</CardTitle>
          <CardDescription>Monthly alert summary for the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="alerts" fill="var(--color-alerts)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
