import { useState } from "react";

export default function Dashboard() {
  useState(() => {
    window.document.title = "Dashboard";
  });

  return (
    <div className="p-2">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white shadow rounded">Total Employees: 120</div>
        <div className="p-4 bg-white shadow rounded">
          Monthly Payroll: ₱500,000
        </div>
        <div className="p-4 bg-white shadow rounded">Attendance Rate: 95%</div>
      </div>
    </div>
  );
}
