import { useState } from "react";
import "../styles/AddExpense.css";
import { addTransaction } from "../services/transactionService";

function AddExpense() {

  const [formData, setFormData] = useState({
    type: "Expense",
    description: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const transactionData = {
        type: formData.type,
        description: formData.description,
        amount: Number(formData.amount),
        category: formData.category,
        date: formData.date,
      };


      const response = await addTransaction(transactionData);

      console.log("Transaction Added:", response);

      alert(`${formData.type} Added Successfully!`);


      setFormData({
        type: "Expense",
        description: "",
        amount: "",
        category: "Food",
        date: new Date().toISOString().split("T")[0],
      });


    } catch (error) {

      console.log("Error:", error);
      console.log("Response:", error.response?.data);

      alert("Failed to add transaction");

    }

  };



  return (

    <div className="add-expense">

      <h2>Add New Transaction</h2>


      <form onSubmit={handleSubmit}>


        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option value="Expense">
            Expense
          </option>

          <option value="Income">
            Income
          </option>

        </select>



        <input
          type="text"
          name="description"
          placeholder="Title"
          value={formData.description}
          onChange={handleChange}
          required
        />



        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />



        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >

          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Entertainment</option>
          <option>Salary</option>
          <option>Other</option>

        </select>



        <button type="submit">
          Add Transaction
        </button>


      </form>

    </div>

  );

}

export default AddExpense;