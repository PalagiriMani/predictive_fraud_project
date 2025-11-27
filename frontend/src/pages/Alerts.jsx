import Layout from "../components/Layout";
import AlertsList from "../components/AlertsList";

export default function Alerts() {
  return (
    <Layout>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-red-500 to-orange-500 text-transparent bg-clip-text">
        Alerts
      </h1>

      <AlertsList />
    </Layout>
  );
}
