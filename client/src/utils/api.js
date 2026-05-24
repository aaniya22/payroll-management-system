import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);

// Employees
export const getEmployees = () => API.get('/employees');
export const getEmployee = (id) => API.get(`/employees/${id}`);
export const addEmployee = (data) => API.post('/employees', data);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);

// Payroll
export const getPayrolls = () => API.get('/payroll');
export const getEmployeePayroll = (id) => API.get(`/payroll/employee/${id}`);
export const generatePayroll = (data) => API.post('/payroll', data);
export const updatePayroll = (id, data) => API.put(`/payroll/${id}`, data);
export const deletePayroll = (id) => API.delete(`/payroll/${id}`);