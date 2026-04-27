import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Dashboard from "../../pages/Dashboard";
import Employees from "../../pages/Employees";
import Payroll from "../../pages/Payroll";
import Attendance from "../../pages/Attendance";
import Payslip from "../../pages/Payslip";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DashboardLayout() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "employees":
        return <Employees />;
      case "payroll":
        return <Payroll />;
      case "payslip":
        return <Payslip />;
      case "attendance":
        return <Attendance />;
      default:
        return <Dashboard />;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }
  }, [navigate]);
  return (
    <div className="flex bg-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main>{renderContent()}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
