import React, { useState } from 'react';
import type { Employee } from '../../types';
import { Users, Search, UserPlus } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useEmployeeStore } from '../../store/useEmployeeStore';
import { useAuthStore } from '../../store/useAuthStore';

import EmployeeCard from './EmployeeCard';
import EmployeeDetailModal from './EmployeeDetailModal';
import EmployeeForm from './EmployeeForm';

const EmployeesPage: React.FC = () => {
  const { employees, deleteEmployee } = useEmployeeStore();
  const currentUser = useAuthStore(s => s.user);
  const { t } = useLanguage();
  const isAdmin = currentUser?.role === 'ADMIN';

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(employees[0] || null);

  const filteredEmployees = employees.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenEdit = (emp: Employee, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingEmp(emp);
  };

  const handleDelete = (emp: Employee, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`"${emp.name}" ni bazadan o'chirmoqchimisiz?`)) {
      deleteEmployee(emp.id);
      if (selectedEmp?.id === emp.id) setSelectedEmp(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Users className="w-6 h-6 text-cyan-400" />
            <span>{t('emp.title')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t('emp.subtitle')}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={t('emp.search')}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-48 sm:w-64"
            />
          </div>

          {isAdmin && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-semibold text-xs transition-all shadow-lg shadow-cyan-600/20 flex items-center space-x-2 shrink-0"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t('emp.add')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Employee Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredEmployees.map(emp => (
            <EmployeeCard
              key={emp.id}
              emp={emp}
              isSelected={selectedEmp?.id === emp.id}
              isAdmin={isAdmin}
              onClick={() => setSelectedEmp(emp)}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {/* Right Col: Selected Employee Detail */}
        <EmployeeDetailModal
          selectedEmp={selectedEmp}
          onEdit={handleOpenEdit}
        />
      </div>

      {/* Add / Edit Form Modal */}
      {(showAddModal || editingEmp) && (
        <EmployeeForm
          empToEdit={editingEmp}
          onClose={() => {
            setShowAddModal(false);
            setEditingEmp(null);
          }}
          onSaved={(savedEmp) => {
            if (selectedEmp?.id === savedEmp.id) {
              setSelectedEmp(savedEmp);
            }
          }}
        />
      )}
    </div>
  );
};

export default EmployeesPage;
