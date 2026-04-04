import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";

export default function App() {

  const [data, setData] = useState(() => {
  const saved = localStorage.getItem("transactions");

  if (saved) return JSON.parse(saved);

  // DEFAULT DATA
  return [
    { id: 1, date: "2026-03-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2026-03-02", amount: 300, category: "Food", type: "expense" },
    { id: 3, date: "2026-03-03", amount: 1200, category: "Shopping", type: "expense" },
    { id: 4, date: "2026-03-04", amount: 800, category: "Transport", type: "expense" },
    { id: 5, date: "2026-03-05", amount: 2000, category: "Freelance", type: "income" },
  ];
});

  const [role, setRole] = useState("viewer");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  return (
    <div className={`${dark ? "dark" : ""} min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white p-4`}>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Finance Dashboard</h1>

        <div className="flex gap-3">
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 bg-black text-white rounded"
          >
            🌙
          </button>

          <RoleSwitcher role={role} setRole={setRole} />
        </div>
      </div>

      <Dashboard data={data} />
      <Transactions data={data} setData={setData} role={role} />
      <Insights data={data} />

    </div>
  );
}