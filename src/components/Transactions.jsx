import { useState } from "react";

export default function Transactions({ data, setData, role }) {
  const [search, setSearch] = useState("");

  const filtered = data.filter(d =>
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "2026-03-10",
      amount: 500,
      category: "New",
      type: "expense"
    };
    setData([...data, newTx]);
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h2 className="text-lg font-bold mb-2">Transactions</h2>

      <input
        placeholder="Search..."
        className="p-2 border mb-2 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      {role === "admin" && (
        <button
          onClick={addTransaction}
          className="bg-blue-500 text-white px-3 py-1 rounded mb-2"
        >
          Add Transaction
        </button>
      )}

      <table className="w-full">
        <thead>
          <tr className="text-left">
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
  {filtered.map((t) => (
    <tr key={t.id} className="border-t">
      <td>{t.date}</td>
      <td>{t.category}</td>
      <td>₹{t.amount}</td>
      <td>{t.type}</td>

      {/* 👇 ADD THIS */}
      <td>
        {role === "admin" && (
          <button
            onClick={() => deleteTx(t.id)}
            className="text-red-500 hover:underline"
          >
            Delete
          </button>
        )}
      </td>

    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
}