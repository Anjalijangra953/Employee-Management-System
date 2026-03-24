import axios from "axios";

const REST_API_BASE_URL='http://localhost:9091/api/employees';

export const listEmployees= () => axios.get(`${REST_API_BASE_URL}/allemployees`);

export const createEmployee=(employee)=>axios.post(REST_API_BASE_URL,employee);

export const getEmployee=(employeeId)=>axios.get(REST_API_BASE_URL+'/'+employeeId);

export const updateEmployee=(employeeId,employee)=>axios.put(`http://localhost:9091/api/employees/update/${employeeId}`, employee);

export const deleteEmployee=(employeeId)=>axios.delete(`http://localhost:9091/api/employees/delete/${employeeId}`);