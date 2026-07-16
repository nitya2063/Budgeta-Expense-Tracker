import { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import { getTransactions } from "../services/transactionService";

function SummaryCards() {

  const [transactions, setTransactions] = useState([]);


  useEffect(() => {
    fetchTransactions();
  }, []);


  const fetchTransactions = async () => {
    try {

      const data = await getTransactions();

      console.log("Transaction Data:", data);

      setTransactions(data);

    } catch (error) {

      console.log("Error fetching transactions:", error);

    }
  };


  const totalIncome = transactions
    .filter(
      (transaction) => transaction.type === "Income"
    )
    .reduce(
      (total, transaction) => total + Number(transaction.amount),
      0
    );


  const totalExpense = transactions
    .filter(
      (transaction) => transaction.type === "Expense"
    )
    .reduce(
      (total, transaction) => total + Number(transaction.amount),
      0
    );


  const balance = totalIncome - totalExpense;



  return (
    <div className="summary-container">

      <div className="card">
        <h3>Total Balance</h3>
        <h2>Rs. {balance}</h2>
      </div>


      <div className="card">
        <h3>Total Income</h3>
        <h2>Rs. {totalIncome}</h2>
      </div>


      <div className="card">
        <h3>Total Expense</h3>
        <h2>Rs. {totalExpense}</h2>
      </div>

    </div>
  );
}


export default SummaryCards;