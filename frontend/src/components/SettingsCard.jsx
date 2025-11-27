import { useState } from "react";
import { setApiUrl } from "../store/apiStore";

export default function SettingsCard() {
  const [apiEndpoint, setApiEndpoint] = useState("http://127.0.0.1:8000");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">

      {/* Profile Section */}
      <h2 className="text-2xl font-bold text-indigo-600 mb-4">Profile</h2>

      <div className="flex items-center gap-4 mb-6">
        <img
          src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff"
          className="w-16 h-16 rounded-full shadow-md"
        />
        <div>
          <p className="text-xl font-bold">John Doe</p>
          <p className="text-gray-500">Fraud Analyst</p>
        </div>
      </div>

      <hr className="my-6" />

      {/* Theme Toggle */}
      <h2 className="text-2xl font-bold text-indigo-600 mb-4">Theme</h2>
      <div className="flex items-center gap-3 mb-6">
        <label className="text-lg font-medium">Dark Mode</label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
          className="w-5 h-5"
        />
      </div>

      <hr className="my-6" />

      {/* API Endpoint */}
      <h2 className="text-2xl font-bold text-indigo-600 mb-4">API Endpoint</h2>
      <input
        type="text"
        value={apiEndpoint}
        onChange={(e) => setApiEndpoint(e.target.value)}
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
      />

      <button
        onClick={() => {
          setApiUrl(apiEndpoint);
          alert("API endpoint saved!");
        }}
        className="mt-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-2 rounded-lg shadow-lg hover:opacity-90"
      >
        Save Settings
      </button>

    </div>
  );
}
