import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "../styles/ChartSection.css";

const data = [
  { name: "Food", value: 2500 },
  { name: "Transport", value: 450 },
  { name: "Entertainment", value: 800 },
];

const COLORS = ["#2563eb", "#16a34a", "#dc2626"];

function ChartSection() {
  return (
    <div className="chart-container">
      <h2>Expense Breakdown</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartSection;