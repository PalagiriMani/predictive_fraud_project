import { FaExclamationTriangle, FaShieldAlt, FaInfoCircle } from "react-icons/fa";

export default function AlertsList() {
  const alerts = [
    {
      title: "High Value Fraud Attempt",
      level: "High",
      icon: <FaExclamationTriangle />,
      message: "Multiple transactions detected exceeding ₹50,000.",
    },
    {
      title: "Suspicious Login Location",
      level: "Medium",
      icon: <FaShieldAlt />,
      message: "Customer logged in from a new location.",
    },
    {
      title: "New Device Login",
      level: "Low",
      icon: <FaInfoCircle />,
      message: "User logged in from an unregistered device.",
    },
  ];

  const colors = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {alerts.map((alert, index) => (
        <div
          key={index}
          className="bg-white shadow-lg rounded-xl p-6 flex gap-4 items-start border-l-8"
          style={{ borderColor: alert.level === "High" ? "#ef4444" : alert.level === "Medium" ? "#f59e0b" : "#22c55e" }}
        >
          <div className={`text-3xl p-3 rounded-full text-white ${colors[alert.level]}`}>
            {alert.icon}
          </div>

          <div>
            <h3 className="text-xl font-bold">{alert.title}</h3>
            <p className="text-gray-600 mt-1">{alert.message}</p>

            <span
              className={`inline-block mt-3 px-3 py-1 text-white text-sm rounded-full ${colors[alert.level]}`}
            >
              {alert.level} Severity
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
