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

  // ✅ DELETE FUNCTION (IMPORTANT)
  const deleteTx = (id) => {
    setData(data.filter(d => d.id !== id));
  };

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-2xl shadow-md hover:shadow-xl transition mb-6">

      <h2 className="text-lg font-bold mb-3">Transactions</h2>

      {/* SEARCH INPUT */}
      <input
        placeholder="Search..."
        className="p-2 border mb-3 w-full rounded 
                   bg-white dark:bg-gray-700 
                   text-black dark:text-white"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ADD BUTTON */}
      {role === "admin" && (
        <button
          onClick={addTransaction}
          className="bg-blue-500 text-white px-3 py-1 rounded mb-3 hover:bg-blue-600 transition"
        >
          Add Transaction
        </button>
      )}

      {/* TABLE */}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b border-gray-300 dark:border-gray-600">
            <th className="p-2">Date</th>
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Type</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr
              key={t.id}
              className="border-t border-gray-200 dark:border-gray-700 
                         hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              <td className="p-2">{t.date}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.type}</td>

              <td className="p-2">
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

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <p className="text-center mt-4 text-gray-400">
          No transactions found
        </p>
      )}

    </div>
  );
}