import Layout from "../components/Layout";
import RiskRadarChart from "../components/RiskRadarChart";
import UserProfileCard from "../components/UserProfileCard";

export default function RiskProfile() {
  return (
    <Layout>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text">
        Risk Profile
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <UserProfileCard />
        <RiskRadarChart />
      </div>
    </Layout>
  );
}
