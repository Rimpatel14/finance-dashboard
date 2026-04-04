import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const COLORS = ["#3b82f6", "#22c55e", "#ef4444", "#facc15"];

export default function Charts({ data }) {

  const categoryData = Object.values(
    data.reduce((acc, item) => {
      if (item.type === "expense") {
        acc[item.category] = acc[item.category] || { name: item.category, value: 0 };
        acc[item.category].value += item.amount;
      }
      return acc;
    }, {})
  );

  return (
    <div className="grid md:grid-cols-2 gap-6 bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

      {/* PIE CHART */}
      <div>
        <h2 className="font-semibold mb-4 text-lg">Spending Breakdown</h2>

        <PieChart width={300} height={250}>
          <Pie data={categoryData} dataKey="value">
            {categoryData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "none",
              color: "white"
            }}
          />
        </PieChart>
      </div>

      {/* LINE CHART */}
      <div>
        <h2 className="font-semibold mb-4 text-lg">Trend</h2>

        <LineChart width={300} height={250} data={data}>
          
          <XAxis
            dataKey="date"
            stroke="#9ca3af"
          />

          <YAxis
            stroke="#9ca3af"
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "none",
              color: "white"
            }}
          />

          <Line
            type="monotone"
            dataKey="amount"
            stroke="#3b82f6"
            strokeWidth={2}
          />

        </LineChart>
      </div>

    </div>
  );
}