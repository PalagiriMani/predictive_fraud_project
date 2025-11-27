export default function Header() {
  return (
    <header className="h-16 bg-white shadow-md flex items-center justify-between px-6">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
        Predictive Fraud Intelligence
      </h2>

      <div className="flex items-center gap-4">
        <img
          src="https://ui-avatars.com/api/?name=User&background=6a5acd&color=fff"
          className="w-10 h-10 rounded-full shadow-md"
        />
      </div>
    </header>
  );
}
