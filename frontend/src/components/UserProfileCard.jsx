export default function UserProfileCard() {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
      <div className="flex items-center gap-4">
        <img
          src="https://ui-avatars.com/api/?name=Rishab&background=8b5cf6&color=fff"
          className="w-20 h-20 rounded-full shadow-md"
        />

        <div>
          <h2 className="text-2xl font-bold">Rishab Kumar</h2>
          <p className="text-white/70">Customer ID: CUST_2341</p>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-lg"><strong>Account Age:</strong> 450 days</p>
        <p className="text-lg"><strong>KYC Status:</strong> Verified</p>
        <p className="text-lg"><strong>Last Login:</strong> Bangalore</p>
      </div>

      <div className="mt-6">
        <span className="px-4 py-2 bg-white text-indigo-600 font-bold rounded-full shadow-md text-lg">
          Risk Score: 82 / 100
        </span>
      </div>
    </div>
  );
}
