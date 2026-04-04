export default function SummaryCards({ data }) {

  const income = data.filter(d => d.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = data.filter(d => d.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

  return (
    <div className="grid md:grid-cols-3 gap-4 mb-4">

      <Card title="Balance" value={balance} color="bg-blue-500" />
      <Card title="Income" value={income} color="bg-green-500" />
      <Card title="Expenses" value={expense} color="bg-red-500" />

    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      className={`
        p-5 rounded-xl shadow hover:shadow-lg transition
        bg-white dark:bg-gray-800
        text-black dark:text-white border-l-4 ${color}
      `}
    >
      <h2 className="text-sm opacity-70">{title}</h2>
      <p className="text-2xl font-bold mt-1">₹ {value}</p>
    </div>
  );
}