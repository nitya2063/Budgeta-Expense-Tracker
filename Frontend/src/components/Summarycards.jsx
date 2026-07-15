import "../styles/Dashboard.css";

function SummaryCards() {
  return (
    <div className="summary-container">
      <div className="card">
        <h3>Total Balance</h3>
        <h2>Rs. 0</h2>
      </div>

      <div className="card">
        <h3>Total Income</h3>
        <h2>Rs. 0</h2>
      </div>

      <div className="card">
        <h3>Total Expense</h3>
        <h2>Rs. 0</h2>
      </div>
    </div>
  );
}

export default SummaryCards;