'use client'

import { Sensor, LocationDetails } from "@/lib/types";
import { SensorCard } from "./sensor-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { WaterStorageCard } from "./water-storage-card";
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

export function DashboardTab({ sensors, locationDetails, loading }: { sensors: Sensor[], locationDetails: LocationDetails, loading: boolean }) {
  const utilizationRate = locationDetails.capacity > 0 ? (locationDetails.currentStorage / locationDetails.capacity) * 100 : 0;
  
  return (
    <div className="space-y-6">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <WaterStorageCard 
          title="Current Water Storage"
          value={locationDetails.currentStorage}
          unit={locationDetails.unit}
          description="Live from storage tank sensors"
        />
         <WaterStorageCard 
          title="Water Utilisation Rate"
          value={utilizationRate}
          unit="%"
          description="Based on current storage vs. capacity"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
             <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                 <Skeleton className="h-5 w-5 rounded-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-20 mb-2" />
                <Skeleton className="h-4 w-12 mb-4" />
                <Skeleton className="h-8 w-24 rounded-full" />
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
