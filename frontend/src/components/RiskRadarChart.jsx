import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
} from "recharts";

const data = [
  { subject: "Login Risk", value: 80 },
  { subject: "Transaction Risk", value: 95 },
  { subject: "Device Risk", value: 70 },
  { subject: "Location Risk", value: 60 },
  { subject: "Behavior Risk", value: 85 },
];

export default function RiskRadarChart() {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4 text-indigo-600">
        Risk Radar
      </h2>

      <RadarChart
        cx={200}
        cy={200}
        outerRadius={140}
        width={400}
        height={400}
        data={data}
      >
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis />
        <Tooltip />
        <Radar
          name="Risk"
          dataKey="value"
          stroke="#6366f1"
          fill="#818cf8"
          fillOpacity={0.6}
        />
      </RadarChart>
    </div>
  );
}
