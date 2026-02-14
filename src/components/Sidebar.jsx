import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h3>EHR System</h3>
      <Link to="/">Dashboard</Link>
      <Link to="/add-patient">Add Patient</Link>
      <Link to="/add-record">Add Record</Link>
      <Link to="/records">View Records</Link>
    </div>
  );
};

export default Sidebar;
