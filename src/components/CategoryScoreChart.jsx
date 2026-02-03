import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from "recharts";

export default function CategoryScoreChart({ data }) {
  if (!data || !data.length) {
    return <p className="text-sm text-ink/60">No scores available.</p>;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="70%">
          <PolarGrid stroke="#c7b89a" />
          <PolarAngleAxis dataKey="category" tick={{ fill: "#1f2937", fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#6b7280" }} />
          <Radar name="Score" dataKey="score" stroke="#8c3b2f" fill="#8c3b2f" fillOpacity={0.4} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
