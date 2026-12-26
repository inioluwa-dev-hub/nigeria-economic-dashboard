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

type InflationChartProps = {
  data: {
    year: number;
    value: number;
  }[];
};

export default function InflationChart({ data }: InflationChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip
          formatter={(value) => [`${value}%`, "Inflation Rate"]}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#f97316"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}