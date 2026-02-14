import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Routes, Route } from "react-router-dom";
import AddPatient from "./AddPatient";
import AddRecord from "./AddRecord";
import ViewRecord from "./ViewRecord";

const Dashboard = () => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <Routes>
          <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
          <Route path="/add-patient" element={<AddPatient />} />
          <Route path="/add-record" element={<AddRecord />} />
          <Route path="/records" element={<ViewRecords />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
