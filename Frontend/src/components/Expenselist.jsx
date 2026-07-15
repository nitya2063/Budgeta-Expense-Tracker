import "../styles/ExpenseList.css";

function ExpenseList() {
  const transactions = [
    {
      id: 1,
      title: "Groceries",
      amount: 2500,
      category: "Food",
    },
    {
      id: 2,
      title: "Netflix",
      amount: 800,
      category: "Entertainment",
    },
    {
      id: 3,
      title: "Taxi",
      amount: 450,
      category: "Transport",
    },
  ];

  return (
    <div className="expense-container">
      <h2>Recent Transactions</h2>

      <table className="expense-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Amount (Rs.)</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>{item.amount}</td>
              <td>
                <button>Edit</button>
                <button style={{ marginLeft: "10px" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;