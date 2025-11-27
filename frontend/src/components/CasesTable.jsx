export default function CasesTable() {
  const cases = [
    {
      id: "CASE_001",
      user: "CUST_102",
      type: "High-Value Fraud",
      investigator: "Amit Singh",
      status: "Open",
    },
    {
      id: "CASE_002",
      user: "CUST_543",
      type: "Multiple Failed Logins",
      investigator: "Priya Nair",
      status: "Under Review",
    },
    {
      id: "CASE_003",
      user: "CUST_777",
      type: "Suspicious Location",
      investigator: "Rohit Verma",
      status: "Closed",
    },
  ];

  const statusColors = {
    "Open": "bg-red-500",
    "Under Review": "bg-yellow-500",
    "Closed": "bg-green-500",
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-xl overflow-hidden">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <tr>
              <th className="p-3">Case ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Fraud Type</th>
              <th className="p-3">Investigator</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {cases.map((c, index) => (
              <tr key={index} className="border-b hover:bg-gray-100 transition">
                <td className="p-3">{c.id}</td>
                <td className="p-3">{c.user}</td>
                <td className="p-3">{c.type}</td>
                <td className="p-3">{c.investigator}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 text-white rounded-full text-sm ${statusColors[c.status]}`}
                  >
                    {c.status}
                  </span>
                </td>

                <td className="p-3">
                  <button className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700">
                    View Case
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
