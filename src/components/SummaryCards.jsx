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
    <div className={`p-5 rounded-xl shadow text-white ${color} hover:shadow-lg transition`}>
      <h2 className="text-sm">{title}</h2>
      <p className="text-2xl font-bold">₹ {value}</p>
    </div>
  );
}