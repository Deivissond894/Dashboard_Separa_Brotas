"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { quarterlyComparison } from "@/lib/mock-data"

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--primary))",
  },
  deals: {
    label: "Deals",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function QuarterlyChart() {
  return (
    <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Quarterly Comparison</CardTitle>
        <CardDescription>Performance across the last 4 quarters</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={quarterlyComparison} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="quarter" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar 
              dataKey="revenue" 
              fill="var(--color-revenue)" 
              radius={[4, 4, 0, 0]} 
              barSize={40}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
