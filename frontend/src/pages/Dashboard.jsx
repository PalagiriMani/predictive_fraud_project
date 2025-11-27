import Layout from "../components/Layout";
import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";

export default function Dashboard() {
  return (
    <Layout>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
        Dashboard
      </h1>

      <DashboardCards />
      <Charts />
    </Layout>
  );
}
