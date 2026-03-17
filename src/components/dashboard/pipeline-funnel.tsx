"use client"

import { Funnel, FunnelChart, ResponsiveContainer, LabelList, Cell, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { pipelineData } from "@/lib/mock-data"

export function PipelineFunnel() {
  return (
    <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl h-full">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Sales Pipeline Funnel</CardTitle>
        <CardDescription>Deal progression by stage</CardDescription>
      </CardHeader>
      <CardContent className="pt-2 flex justify-center">
        <div className="w-full h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <FunnelChart>
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                itemStyle={{ color: 'white' }}
              />
              <Funnel
                dataKey="value"
                data={pipelineData}
                isAnimationActive
              >
                <LabelList position="right" fill="rgba(255,255,255,0.8)" dataKey="stage" stroke="none" />
                {pipelineData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} fillOpacity={0.8} />
                ))}
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
      <div className="px-6 pb-6 mt-auto">
        <div className="grid grid-cols-2 gap-4">
          {pipelineData.slice(0, 4).map((item) => (
            <div key={item.stage} className="flex flex-col gap-1">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{item.stage}</span>
              <span className="text-sm font-semibold">{item.percentage}% conversion</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
