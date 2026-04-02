import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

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
    <div className="grid md:grid-cols-2 gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg transition">

      <div>
        <h2 className="font-bold mb-2">Spending Breakdown</h2>
        <PieChart width={300} height={250}>
          <Pie data={categoryData} dataKey="value">
            {categoryData.map((_, i) => (
              <Cell key={i} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      <div>
        <h2 className="font-bold mb-2">Trend</h2>
        <LineChart width={300} height={250} data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="amount" />
        </LineChart>
      </div>

    </div>
  );
}