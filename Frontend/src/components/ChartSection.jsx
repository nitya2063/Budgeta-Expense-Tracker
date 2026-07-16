import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "../styles/ChartSection.css";

import { getTransactions } from "../services/transactionService";


const COLORS = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#f59e0b",
  "#9333ea"
];


function ChartSection() {

  const [chartData, setChartData] = useState([]);


  useEffect(() => {
    fetchTransactions();
  }, []);



  const fetchTransactions = async () => {

    try {

      const transactions = await getTransactions();

      console.log("Chart Data:", transactions);


      // Only Expense transactions
      const expenses = transactions.filter(
        (transaction) => transaction.type === "Expense"
      );


      // Group by category
      const categoryData = {};

      expenses.forEach((transaction) => {

        if(categoryData[transaction.category]){

          categoryData[transaction.category] += Number(transaction.amount);

        } else {

          categoryData[transaction.category] = Number(transaction.amount);

        }

      });



      const formattedData = Object.keys(categoryData).map(
        (category)=>({
          name: category,
          value: categoryData[category]
        })
      );


      setChartData(formattedData);


    } catch(error){

      console.log(error);

    }

  };



  return (
    <div className="chart-container">

      <h2>Expense Breakdown</h2>


      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={chartData}
            dataKey="value"
            outerRadius={100}
            label
          >

            {chartData.map((entry,index)=>(
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}

          </Pie>


          <Tooltip />

        </PieChart>

      </ResponsiveContainer>


    </div>
  );
}


export default ChartSection;