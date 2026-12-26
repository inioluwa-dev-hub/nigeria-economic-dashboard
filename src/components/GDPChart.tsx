"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type GDPChartProps = {
  data: {
    year: number;
    value: number;
  }[];
};

export default function GDPChart({ data }: GDPChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="year" />

        <YAxis />

        <Tooltip
          formatter={(value) => [`${value}%`, "GDP Growth"]}
        />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#16a34a"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}