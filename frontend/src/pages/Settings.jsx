import Layout from "../components/Layout";
import SettingsCard from "../components/SettingsCard";

export default function Settings() {
  return (
    <Layout>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
        Settings
      </h1>

      <SettingsCard />
    </Layout>
  );
}
