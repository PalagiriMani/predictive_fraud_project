export default function DashboardCards() {
  const cards = [
    { title: "Total Transactions", value: "12,542", color: "from-indigo-500 to-purple-500" },
    { title: "Fraud Cases", value: "243", color: "from-pink-500 to-red-500" },
    { title: "High Risk Users", value: "34", color: "from-yellow-500 to-orange-500" },
    { title: "Model Accuracy", value: "97%", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className={`p-6 rounded-xl text-white shadow-lg bg-gradient-to-br ${c.color}`}
        >
          <h2 className="text-lg">{c.title}</h2>
          <p className="text-4xl font-extrabold mt-2">{c.value}</p>
        </div>
      ))}
    </div>
  );
}
