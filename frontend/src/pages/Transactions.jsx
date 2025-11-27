import Layout from "../components/Layout";
import TransactionsTable from "../components/TransactionsTable";

export default function Transactions() {
  return (
    <Layout>
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
        Transactions
      </h1>

      <TransactionsTable />
    </Layout>
  );
}
