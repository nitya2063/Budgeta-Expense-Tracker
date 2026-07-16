import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import SummaryCards from "../../components/SummaryCards";
import AddExpense from "../../components/AddExpense";
import ExpenseList from "../../components/ExpenseList";
import ChartSection from "../../components/ChartSection";

import "../../styles/Dashboard.css";

function Dashboard() {

  const [user, setUser] = useState("");

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (loggedUser) {
      setUser(loggedUser.name);
    }
  }, []);

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-content">

        <Navbar />

        <main className="dashboard-main">

          <h1 className="dashboard-title">
            Welcome, {user} 👋
          </h1>

          <SummaryCards />

          <AddExpense />

          <ExpenseList />

          <ChartSection />

        </main>

      </div>

    </div>
  );
}

export default Dashboard;