import "../styles/Sidebar.css";
import {
  FaHome,
  FaWallet,
  FaChartPie,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Budgeta</h2>

      <ul>
        <li>
          <FaHome /> Dashboard
        </li>

        <li>
          <FaWallet /> Transactions
        </li>

        <li>
          <FaChartPie /> Reports
        </li>

        <li>
          <FaCog /> Settings
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;