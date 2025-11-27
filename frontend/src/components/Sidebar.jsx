import { Link, useLocation } from "react-router-dom";
import { FaHome, FaTable, FaBell, FaUserShield, FaCogs, FaFolder } from "react-icons/fa";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Transactions", icon: <FaTable />, path: "/transactions" },
    { name: "Alerts", icon: <FaBell />, path: "/alerts" },
    { name: "Risk Profile", icon: <FaUserShield />, path: "/risk-profile" },
    { name: "Cases", icon: <FaFolder />, path: "/cases" },
    { name: "Settings", icon: <FaCogs />, path: "/settings" },
  ];

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-purple-600 to-indigo-700 text-white flex flex-col shadow-xl">
      <div className="p-6 text-3xl font-extrabold tracking-wide">
        Fraud<span className="text-yellow-300">AI</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`flex items-center gap-3 p-3 rounded-lg text-lg font-medium transition-all 
            ${location.pathname === item.path
              ? "bg-white/25 backdrop-blur-xl shadow-md"
              : "hover:bg-white/10"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
