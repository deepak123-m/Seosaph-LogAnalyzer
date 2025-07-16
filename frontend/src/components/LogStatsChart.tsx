import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { LogStats } from "../types/log";

export const LogStatsChart = ({ stats }: { stats: LogStats }) => {
  const data = [
    { name: "INFO", count: stats.levelCounts.INFO || 0, color: "#34D399" }, 
    { name: "WARN", count: stats.levelCounts.WARN || 0, color: "#FBBF24" },  
    { name: "ERROR", count: stats.levelCounts.ERROR || 0, color: "#F87171" }, 
  ];

  return (
    <div className="bg-gradient-to-br from-white via-indigo-50 to-purple-100 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold text-indigo-800 mb-1"> Log Statistics (Last Minute)</h2>
      <p className="text-sm text-gray-600 mb-4">
        Total Logs: <span className="font-medium text-gray-800">{stats.total}</span> | Error Rate:{" "}
        <span className="font-medium text-red-500">{(stats.errorRate * 100).toFixed(1)}%</span>
      </p>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fill: "#4B5563", fontWeight: 500 }} />
            <YAxis />
            <Tooltip
              contentStyle={{ backgroundColor: "#fff", borderRadius: 10, border: "1px solid #E5E7EB" }}
              labelStyle={{ fontWeight: "bold", color: "#4B5563" }}
            />
            <Legend
              formatter={(value) => (
                <span style={{ color: "#4B5563", fontWeight: 500 }}>{value}</span>
              )}
            />
            <Bar dataKey="count" name="Log Count">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
