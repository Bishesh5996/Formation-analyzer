import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function ComparisonChart({ data }) {
  if (!data || !data.length) {
    return <p className="text-sm text-ink/60">No comparison data.</p>;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
          <XAxis dataKey="name" tick={{ fill: "#1f2937", fontSize: 12 }} />
          <YAxis domain={[0, 100]} tick={{ fill: "#6b7280" }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="totalScore" fill="#8c3b2f" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
