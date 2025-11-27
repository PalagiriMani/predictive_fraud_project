import { useState } from "react";
import { predictFraud } from "../utils/api";

export default function TransactionsTable() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);

  // Dummy Data — replace with backend data later
  const data = [
    {
      id: "TXN_101",
      user: "Cust_1",
      amount: 12000,
      channel: "Web",
      hour: 14,
      weekday: 2,
      account_age_days: 450,
    },
    {
      id: "TXN_102",
      user: "Cust_2",
      amount: 55000,
      channel: "Mobile",
      hour: 10,
      weekday: 1,
      account_age_days: 300,
    }
  ];

  const filtered = data.filter((txn) =>
    txn.id.toLowerCase().includes(search.toLowerCase()) ||
    txn.user.toLowerCase().includes(search.toLowerCase()) ||
    txn.channel.toLowerCase().includes(search.toLowerCase())
  );

  async function handlePredict(txn) {
    const payload = {
      account_age_days: txn.account_age_days,
      transaction_amount: txn.amount,
      hour: txn.hour,
      weekday: txn.weekday,
      is_high_value: txn.amount > 50000 ? 1 : 0,
    };

    const res = await predictFraud(payload);
    setResult({
      id: txn.id,
      fraud: res.is_fraud,
    });
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      
      {/* Search Bar */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search transaction..."
          className="p-3 border rounded-lg w-72 focus:ring-2 focus:ring-indigo-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-xl overflow-hidden">
          <thead className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
            <tr>
              <th className="p-3">Transaction ID</th>
              <th className="p-3">Customer</th>
              <th className="p p-3">Amount</th>
              <th className="p-3">Channel</th>
              <th className="p-3">Predict</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((txn, index) => (
              <tr key={index} className="border-b hover:bg-gray-100 transition">
                <td className="p-3">{txn.id}</td>
                <td className="p-3">{txn.user}</td>
                <td className="p-3">₹{txn.amount}</td>
                <td className="p-3">{txn.channel}</td>
                <td className="p-3">
                  <button
                    className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700"
                    onClick={() => handlePredict(txn)}
                  >
                    Predict
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Prediction Result Popup */}
      {result && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-96 text-center">
            <h2 className="text-2xl font-bold mb-4">Prediction Result</h2>
            <p className="text-lg mb-6">
              Transaction <span className="font-bold">{result.id}</span> is:
            </p>

            <p
              className={`text-3xl font-extrabold ${
                result.fraud === 1 ? "text-red-500" : "text-green-600"
              }`}
            >
              {result.fraud === 1 ? "FRAUD" : "LEGIT"}
            </p>

            <button
              className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg"
              onClick={() => setResult(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
