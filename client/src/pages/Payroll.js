import React, { useState, useEffect } from 'react';
import { getPayrolls, getEmployees, generatePayroll, updatePayroll, deletePayroll } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiPlus, FiArrowLeft, FiTrash2 } from 'react-icons/fi';

const Payroll = () => {
  const [payrolls, setPayrolls] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    employee: '', month: '', year: '', basicSalary: '', allowances: '', deductions: ''
  });
  const navigate = useNavigate();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [payRes, empRes] = await Promise.all([getPayrolls(), getEmployees()]);
      setPayrolls(payRes.data);
      setEmployees(empRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await generatePayroll({
        ...formData,
        basicSalary: Number(formData.basicSalary),
        allowances: Number(formData.allowances),
        deductions: Number(formData.deductions),
        year: Number(formData.year)
      });
      toast.success('Payroll generated!');
      setShowForm(false);
      fetchData();
      setFormData({ employee: '', month: '', year: '', basicSalary: '', allowances: '', deductions: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate payroll');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updatePayroll(id, { status, paymentDate: new Date() });
      toast.success('Status updated!');
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this payroll record?')) {
      try {
        await deletePayroll(id);
        toast.success('Payroll deleted!');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete payroll');
      }
    }
  };

  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-800 text-white px-8 py-4 flex justify-between items-center shadow-lg">
        <h1 className="text-2xl font-bold">PayrollPro</h1>
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 hover:text-blue-200">
          <FiArrowLeft /> Back to Dashboard
        </button>
      </nav>

      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Payroll Management</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800"
          >
            <FiPlus /> Generate Payroll
          </button>
        </div>

        {/* Generate Payroll Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <h3 className="text-lg font-bold mb-4">Generate Payroll</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <select className="border rounded-lg px-4 py-2" value={formData.employee} onChange={(e) => setFormData({ ...formData, employee: e.target.value })} required>
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp._id} value={emp._id}>{emp.employeeId} - {emp.designation}</option>
                ))}
              </select>
              <select className="border rounded-lg px-4 py-2" value={formData.month} onChange={(e) => setFormData({ ...formData, month: e.target.value })} required>
                <option value="">Select Month</option>
                {months.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <input className="border rounded-lg px-4 py-2" placeholder="Year" type="number" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} required />
              <input className="border rounded-lg px-4 py-2" placeholder="Basic Salary" type="number" value={formData.basicSalary} onChange={(e) => setFormData({ ...formData, basicSalary: e.target.value })} required />
              <input className="border rounded-lg px-4 py-2" placeholder="Allowances" type="number" value={formData.allowances} onChange={(e) => setFormData({ ...formData, allowances: e.target.value })} />
              <input className="border rounded-lg px-4 py-2" placeholder="Deductions" type="number" value={formData.deductions} onChange={(e) => setFormData({ ...formData, deductions: e.target.value })} />
              <div className="col-span-2 flex gap-4">
                <button type="submit" className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800">Generate</button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Payroll Table */}
        <div className="bg-white rounded-xl shadow p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="pb-3">Employee</th>
                <th className="pb-3">Month/Year</th>
                <th className="pb-3">Basic Salary</th>
                <th className="pb-3">Allowances</th>
                <th className="pb-3">Deductions</th>
                <th className="pb-3">Net Salary</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payrolls.map((pay) => (
                <tr key={pay._id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{pay.employee?.employeeId}</td>
                  <td className="py-3">{pay.month} {pay.year}</td>
                  <td className="py-3">₹{pay.basicSalary.toLocaleString()}</td>
                  <td className="py-3">₹{pay.allowances.toLocaleString()}</td>
                  <td className="py-3">₹{pay.deductions.toLocaleString()}</td>
                  <td className="py-3 font-bold">₹{pay.netSalary.toLocaleString()}</td>
                  <td className="py-3">
                    <select
                      value={pay.status}
                      onChange={(e) => handleStatusChange(pay._id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-sm border-0 ${pay.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                    </select>
                  </td>
                  <td className="py-3">
                    <button onClick={() => handleDelete(pay._id)} className="text-red-500 hover:text-red-700">
                      <FiTrash2 />
                    </button>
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

export default Payroll;