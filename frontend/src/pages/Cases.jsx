import Layout from "../components/Layout";
import CasesTable from "../components/CasesTable";

export default function Cases() {
  return (
    <Layout>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
        Case Management
      </h1>

      <CasesTable />
    </Layout>
  );
}
