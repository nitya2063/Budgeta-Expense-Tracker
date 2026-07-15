import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import SummaryCards from "../../components/SummaryCards";
import ExpenseList from "../../components/ExpenseList";
import AddExpense from "../../components/AddExpense";
import ChartSection from "../../components/ChartSection";

function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "30px" }}>
          <h1>Dashboard</h1>

          <SummaryCards />
          <AddExpense />
          <ExpenseList />
          <ChartSection />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;