import {
  FaUsers,
  FaMoneyCheckAlt,
  FaFileInvoice,
  FaCalendarCheck,
  FaTachometerAlt,
} from "react-icons/fa";

export default function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { name: "dashboard", label: "Dashboard", icon: FaTachometerAlt },
    { name: "employees", label: "Employees", icon: FaUsers },
    { name: "attendance", label: "Attendance", icon: FaCalendarCheck },
    { name: "payroll", label: "Payroll", icon: FaMoneyCheckAlt },
    { name: "payslip", label: "Payslip", icon: FaFileInvoice }
    ,
  ];

  return (
    <div className="w-64 min-h-screen flex flex-col bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-100 shadow-xl border-r border-gray-200 dark:border-gray-800">
      
      {/* Header */}
      <div className="p-5 text-2xl font-semibold border-b border-gray-200 dark:border-gray-800">
        Admin Panel
      </div>

      {/* Menu */}
      <ul className="flex-1 space-y-2 mx-4 pt-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.name;

          return (
            <li
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
                ${
                  isActive
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:translate-x-1"
                }`}
            >
              <Icon size={18} />
              <span className="font-medium">{tab.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}