import {
  PieChart, Pie, Cell,
  LineChart, Line,
  XAxis, YAxis, Tooltip,
  BarChart, Bar, Legend,
} from "recharts";

const pieData = [
  { name: "Legit", value: 12000 },
  { name: "Fraud", value: 542 },
];

const pieColors = ["#4f46e5", "#ec4899"];

const lineData = [
  { hour: "0", count: 30 },
  { hour: "1", count: 24 },
  { hour: "2", count: 12 },
  { hour: "3", count: 8 },
  { hour: "4", count: 6 },
  { hour: "5", count: 14 },
];

const barData = [
  { channel: "Web", count: 400 },
  { channel: "Mobile", count: 600 },
  { channel: "POS", count: 300 },
  { channel: "ATM", count: 200 },
];

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      
      {/* Fraud Pie Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4">Fraud vs Legit</h2>
        <PieChart width={300} height={250}>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={90}
            fill="#8884d8"
            dataKey="value"
          >
            {pieData.map((_, index) => (
              <Cell key={index} fill={pieColors[index]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </div>

      {/* Hourly Line Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4">Transactions Over Time</h2>
        <LineChart width={350} height={250} data={lineData}>
          <XAxis dataKey="hour" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} />
        </LineChart>
      </div>

      {/* Channel Bar Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4">Channel Distribution</h2>
        <BarChart width={350} height={250} data={barData}>
          <XAxis dataKey="channel" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#a855f7" />
        </BarChart>
      </div>

    </div>
  );
}
