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

type UnemploymentChartProps = {
  data: {
    year: number;
    value: number;
  }[];
};

export default function UnemploymentChart({
  data,
}: UnemploymentChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip
          formatter={(value) => [
            `${Number(value).toFixed(2)}%`,
            "Unemployment Rate",
          ]}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#9333ea"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}