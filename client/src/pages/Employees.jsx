import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const STATUS_OPTIONS = ["Active", "Terminated", "Resigned", "On Leave"];
const PAGE_SIZE = 5;

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ name: "", email: "", position: "", status: "Active" });
    setIsModalOpen(true);
  };

  const openEditModal = (emp) => {
    setEditingId(emp.id);
    setForm(emp);
    setIsModalOpen(true);
  };

  const saveEmployee = () => {
    if (!form.name || !form.email) return toast.error("Name and Email are required");

    if (editingId) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === editingId ? { ...emp, ...form } : emp))
      );
      toast.success("Employee updated successfully");
    } else {
      const newEmployee = {
        id: Date.now(),
        ...form,
      };
      setEmployees((prev) => [...prev, newEmployee]);
      toast.success("Employee added successfully");
    }

    setIsModalOpen(false);
    setForm({ name: "", email: "", position: "", status: "Active" });
  };

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    toast.success("Employee deleted");
  };

  // IMPORT JSON
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (Array.isArray(data)) {
          const formatted = data.map((emp) => ({
            id: emp.id || Date.now() + Math.random(),
            name: emp.name || "",
            email: emp.email || "",
            position: emp.position || "",
            status: emp.status || "Active",
          }));
          setEmployees((prev) => [...prev, ...formatted]);
          toast.success("Employees imported successfully");
        }
      } catch {
        toast.error("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  // Pagination
  const totalPages = Math.ceil(employees.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedEmployees = employees.slice(startIndex, startIndex + PAGE_SIZE);

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200";
      case "Terminated":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-green-200";
      case "Resigned":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200";
      case "On Leave":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Employees
          </h1>

          <div className="flex gap-3 mt-3 flex-wrap">
            <button
              onClick={openAddModal}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2 rounded-xl shadow-lg transition"
            >
              + Add Employee
            </button>

            <label className="cursor-pointer bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-xl shadow hover:opacity-80 transition">
              Import Employees
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Position</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEmployees.map((emp) => (
                <tr key={emp.id} className="border-t dark:border-gray-700">
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.email}</td>
                  <td className="p-3">{emp.position}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(emp.status)}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => openEditModal(emp)}
                      className="px-3 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteEmployee(emp.id)}
                      className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center mt-4 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-lg ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700">

              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                {editingId ? "Edit Employee" : "Add Employee"}
              </h2>

              <div className="flex flex-col gap-3">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                />
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                />
                <input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="Position"
                  className="p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                />
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-5">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-400 hover:bg-gray-500 text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEmployee}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90"
                >
                  Save
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}