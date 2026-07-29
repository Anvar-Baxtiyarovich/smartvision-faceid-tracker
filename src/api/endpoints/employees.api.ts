import { apiClient } from '../client';
import type { Employee } from '../../types';

export const employeesApi = {
  fetchEmployees: () => apiClient.get<Employee[]>('/employees'),
  createEmployee: (employee: Partial<Employee>) => apiClient.post<Employee>('/employees', employee),
  updateEmployee: (id: string, employee: Partial<Employee>) => apiClient.put<Employee>(`/employees/${id}`, employee),
  deleteEmployee: (id: string) => apiClient.delete(`/employees/${id}`),
  syncEmployee: (employeeData: any) => apiClient.post('/employees/sync', employeeData),
};
