"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function PredictionChart({
  history,
}: {
  history: any[];
}) {
  const data = history.map(
    (item, index) => ({
      name: `P${index + 1}`,
      price: item.price,
    })
  );

  if (!history.length) return null;

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">
        Prediction History Chart
      </h2>

      <div className="h-80 border rounded p-4">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="price" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}