'use client'

import { Sensor } from "@/lib/types";
import { SensorCard } from "./sensor-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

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

export function DashboardTab({ sensors }: { sensors: Sensor[] }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {sensors.map(sensor => (
          <SensorCard key={sensor.id} sensor={sensor} />
        ))}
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
