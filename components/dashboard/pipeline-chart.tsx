"use client"

import type { FC } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

type PipelineChartDatum = {
  status: string
  label: string
  value: number
  color: string
}

type PipelineChartProps = {
  data: PipelineChartDatum[]
}

const tooltipFormatter = (value: number) => [`${value}`, "Consultas"]

export const PipelineChart: FC<PipelineChartProps> = ({ data }) => {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} barSize={28}>
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="hsl(var(--muted))" strokeOpacity={0.4} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} width={32} tickLine={false} axisLine={false} />
          <Tooltip
            cursor={{ fill: "rgba(15, 23, 42, 0.08)" }}
            formatter={tooltipFormatter}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid rgba(15, 23, 42, 0.08)",
              boxShadow: "0 10px 40px -20px rgba(15, 23, 42, 0.35)",
              backgroundColor: "white",
            }}
            labelStyle={{ fontWeight: 600, color: "hsl(var(--foreground))" }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((item) => (
              <Cell key={item.status} fill={item.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}


