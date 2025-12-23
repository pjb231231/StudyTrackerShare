import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ProgressChart({ goals }) {
  const data = goals.map((g) => ({
    name: g.title,
    progress: Math.floor((g.currentAmount / g.totalAmount) * 100),
  }));

  if (data.length === 0) return null;

  return (
    <div className="bg-white p-4 mt-8 rounded shadow">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="progress" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProgressChart;