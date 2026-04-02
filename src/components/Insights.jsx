export default function Insights({ data }) {

  const expenses = data.filter(d => d.type === "expense");

  const highest = expenses.reduce((max, curr) =>
    curr.amount > (max?.amount || 0) ? curr : max, null
  );

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-bold mb-2">Insights</h2>

      {highest ? (
        <p>Highest spending: {highest.category} (₹{highest.amount})</p>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
}