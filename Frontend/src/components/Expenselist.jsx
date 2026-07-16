import { useEffect, useState } from "react";
import "../styles/ExpenseList.css";

import {
  getTransactions,
  deleteTransaction,
} from "../services/transactionService";


function ExpenseList() {

  const [transactions, setTransactions] = useState([]);


  // Get all transactions
  const loadTransactions = async () => {
    try {

      const data = await getTransactions();

      console.log("API DATA:", data);

      setTransactions(data);

    } catch (error) {

      console.log(
        "GET TRANSACTION ERROR:",
        error.response?.data || error.message
      );

    }
  };


  useEffect(() => {

    loadTransactions();

  }, []);



  // Delete transaction
  const handleDelete = async (id) => {

    try {

      await deleteTransaction(id);

      alert("Transaction Deleted Successfully");

      loadTransactions();

    } catch (error) {

      console.log(error);

    }

  };



  return (

    <div className="expense-container">

      <h2>Recent Transactions</h2>


      {
        transactions.length === 0 ? (

          <h3>No Transactions Found</h3>

        ) : (

          <table className="expense-table">

            <thead>

              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>

            </thead>


            <tbody>

              {
                transactions.map((item)=>(

                  <tr key={item._id}>

                    <td>
                      {item.description}
                    </td>


                    <td>
                      {item.category}
                    </td>


                    <td>
                      Rs. {item.amount}
                    </td>


                    <td>

                      <button
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>

                    </td>


                  </tr>

                ))
              }

            </tbody>

          </table>

        )
      }


    </div>

  );

}


export default ExpenseList;