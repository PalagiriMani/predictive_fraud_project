import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 relative overflow-hidden">

      {/* Animated Blobs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500/40 rounded-full blur-3xl animate-ping"></div>

      {/* Login Card */}
      <div className="relative z-10 bg-white/20 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40 w-96">
        
        <h1 className="text-4xl font-extrabold text-white text-center pb-6 drop-shadow-lg">
          Fraud<span className="text-yellow-300">AI</span>
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 bg-white/30 rounded-xl outline-none text-white placeholder-white/70"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 bg-white/30 rounded-xl outline-none text-white placeholder-white/70"
        />

        <Link
          to="/dashboard"
          className="block text-center bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-300 hover:to-pink-400 transition text-black font-bold py-3 rounded-xl shadow-lg"
        >
          Login
        </Link>
      </div>

    </div>
  );
}
