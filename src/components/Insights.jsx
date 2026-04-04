export default function Insights({ data }) {

  const expenses = data.filter(d => d.type === "expense");

  const highest = expenses.reduce((max, curr) =>
    curr.amount > (max?.amount || 0) ? curr : max, null
  );

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white 
                    p-6 rounded-2xl shadow-md hover:shadow-xl transition">

      <h2 className="text-lg font-bold mb-3">Insights</h2>

      {highest ? (
        <p className="text-gray-700 dark:text-gray-300">
          Highest spending: 
          <span className="font-semibold text-black dark:text-white">
            {" "} {highest.category}
          </span>
          {" "} (₹{highest.amount})
        </p>
      ) : (
        <p className="text-gray-400">No data available</p>
      )}

    </div>
  );
}