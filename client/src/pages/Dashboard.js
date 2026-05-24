import React, { useState, useEffect } from 'react';
import { getEmployees, getPayrolls } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiUsers, FiDollarSign, FiCheckCircle, FiClock } from 'react-icons/fi';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [empRes, payRes] = await Promise.all([getEmployees(), getPayrolls()]);
      setEmployees(empRes.data);
      setPayrolls(payRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const totalSalary = payrolls.reduce((sum, p) => sum + p.netSalary, 0);
  const paidPayrolls = payrolls.filter(p => p.status === 'paid').length;
  const pendingPayrolls = payrolls.filter(p => p.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-800 text-white px-8 py-4 flex justify-between items-center shadow-lg">
        <h1 className="text-2xl font-bold">PayrollPro</h1>
        <div className="flex items-center gap-6">
          <span className="text-blue-200">Welcome, {user?.name}</span>
          <button onClick={() => navigate('/employees')} className="hover:text-blue-200">Employees</button>
          <button onClick={() => navigate('/payroll')} className="hover:text-blue-200">Payroll</button>
          <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600">Logout</button>
        </div>
      </nav>

      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full"><FiUsers className="text-blue-600 text-2xl" /></div>
            <div>
              <p className="text-gray-500 text-sm">Total Employees</p>
              <p className="text-2xl font-bold text-gray-800">{employees.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-full"><FiDollarSign className="text-green-600 text-2xl" /></div>
            <div>
              <p className="text-gray-500 text-sm">Total Salary Paid</p>
              <p className="text-2xl font-bold text-gray-800">₹{totalSalary.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-full"><FiCheckCircle className="text-purple-600 text-2xl" /></div>
            <div>
              <p className="text-gray-500 text-sm">Paid Payrolls</p>
              <p className="text-2xl font-bold text-gray-800">{paidPayrolls}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 flex items-center gap-4">
            <div className="bg-yellow-100 p-3 rounded-full"><FiClock className="text-yellow-600 text-2xl" /></div>
            <div>
              <p className="text-gray-500 text-sm">Pending Payrolls</p>
              <p className="text-2xl font-bold text-gray-800">{pendingPayrolls}</p>
            </div>
          </div>
        </div>

        {/* Recent Employees */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Employees</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="pb-3">Employee ID</th>
                <th className="pb-3">Department</th>
                <th className="pb-3">Designation</th>
                <th className="pb-3">Salary</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.slice(0, 5).map((emp) => (
                <tr key={emp._id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{emp.employeeId}</td>
                  <td className="py-3">{emp.department}</td>
                  <td className="py-3">{emp.designation}</td>
                  <td className="py-3">₹{emp.salary.toLocaleString()}</td>
                  <td className="py-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${emp.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;