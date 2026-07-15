import "../styles/AddExpense.css";

function AddExpense() {
  return (
    <div className="add-expense">
      <h2>Add New Expense</h2>

      <form>
        <input
          type="text"
          placeholder="Expense Title"
        />

        <input
          type="number"
          placeholder="Amount"
        />

        <select>
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Entertainment</option>
          <option>Other</option>
        </select>

        <button type="submit">
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default AddExpense;