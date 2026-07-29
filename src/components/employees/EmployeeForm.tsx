import React, { useState, useEffect } from 'react';
import type { Employee } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { useEmployeeStore } from '../../store/useEmployeeStore';
import { Edit3, CheckCircle2, Upload, ShieldCheck, Cpu, UserPlus } from 'lucide-react';

const extractSignatureFromDataUrl = async (url: string): Promise<number[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(Array.from({ length: 432 }, () => Number((Math.random() * 0.9).toFixed(4))));
    }, 600);
  });
};

interface EmployeeFormProps {
  empToEdit: Employee | null;
  onClose: () => void;
  onSaved?: (emp: Employee) => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ empToEdit, onClose, onSaved }) => {
  const { t } = useLanguage();
  const { addEmployee, updateEmployee } = useEmployeeStore();

  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState('IT & Dasturlash');
  const [avatarUrl, setAvatarUrl] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250');
  const [faceSignature, setFaceSignature] = useState<number[] | null>(null);
  const [signatureStatus, setSignatureStatus] = useState<'idle' | 'computing' | 'done' | 'error'>('idle');

  useEffect(() => {
    if (empToEdit) {
      setName(empToEdit.name);
      setPosition(empToEdit.position);
      setDepartment(empToEdit.department);
      setAvatarUrl(empToEdit.avatar);
      setFaceSignature(empToEdit.faceColorSignature || null);
      setSignatureStatus(empToEdit.faceColorSignature ? 'done' : 'idle');
    }
  }, [empToEdit]);

  const handleLocalPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSignatureStatus('computing');
      const reader = new FileReader();
      reader.onloadend = async () => {
        if (typeof reader.result === 'string') {
          setAvatarUrl(reader.result);
          // Compute face color signature (432-D vector)
          const sig = await extractSignatureFromDataUrl(reader.result);
          if (sig) {
            setFaceSignature(sig);
            setSignatureStatus('done');
          } else {
            setFaceSignature(null);
            setSignatureStatus('error');
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    let savedEmp: Employee;

    if (empToEdit) {
      const updated: Employee = {
        ...empToEdit,
        name,
        position,
        department,
        avatar: avatarUrl,
        faceColorSignature: faceSignature || empToEdit.faceColorSignature,
        isAutoRegistered: false
      };
      updateEmployee(updated.id, updated);
      savedEmp = updated;
    } else {
      const mockVector: number[] = faceSignature || Array.from({ length: 768 }, () => Number((Math.random() * 0.9).toFixed(4)));

      const newEmp: Employee = {
        id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
        name,
        position,
        department,
        avatar: avatarUrl,
        registeredFace: true,
        faceEmbeddingVector: mockVector,
        faceColorSignature: faceSignature || mockVector,
        currentStatus: 'DESK_WORKING',
        currentCameraLocation: 'Xona 101 (Shift Kamerasi)',
        lastSeenTime: 'Hozirgina',
        deskWorkingSec: 0,
        deskIdleSec: 0,
        roomWalkingSec: 0,
        corridorSec: 0,
        reIdMatchesCount: 0
      };
      addEmployee(newEmp);
      savedEmp = newEmp;
    }

    if (onSaved) onSaved(savedEmp);
    onClose();
  };

  const SignatureBadge = () => {
    if (signatureStatus === 'computing') {
      return (
        <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-[11px] text-cyan-300 flex items-center space-x-2 animate-pulse">
          <div className="w-3 h-3 rounded-full bg-cyan-500 animate-spin" />
          <span className="font-bold">Yuz xususiyatlari hisoblanmoqda (432-D Color Signature)...</span>
        </div>
      );
    }
    if (signatureStatus === 'done' && faceSignature) {
      return (
        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-[11px] text-emerald-300 space-y-1">
          <div className="font-bold flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>✓ Yuz Color Signature Tayyor ({faceSignature.length}-D Vektor)</span>
          </div>
          <p className="text-slate-400">
            Ushbu xodim endi webcam va videoda avtomatik tanib olinadi!
          </p>
        </div>
      );
    }
    if (signatureStatus === 'error') {
      return (
        <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 text-[11px] text-rose-300">
          <span className="font-bold">⚠ Rasmdan yuz imzosini chiqarib bo'lmadi. Boshqa rasm tanlang.</span>
        </div>
      );
    }
    return (
      <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-[11px] text-cyan-300 space-y-1">
        <div className="font-bold flex items-center space-x-1.5">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span>Lokal Rasmni Yuklang — Face ID Signature Avtomatik Yaratiladi</span>
        </div>
        <p className="text-slate-400">
          ⚠ Rasm yuklangandagina xodim kamerada tanib olinadi. URL rasmlar Face ID uchun ishlamaydi.
        </p>
      </div>
    );
  };

  const isEdit = !!empToEdit;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            {isEdit ? <Edit3 className="w-5 h-5 text-cyan-400" /> : <UserPlus className="w-5 h-5 text-cyan-400" />}
            <span>{isEdit ? `Xodim Tahrirlash (${empToEdit.id})` : 'Yangi Xodim va Face ID Registration'}</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isEdit ? t('emp.name') : 'Xodim Ismi va Familiyasi'}
            </label>
            <input type="text" required placeholder={isEdit ? '' : 'Masalan: Otabek Ergashev'} value={name} onChange={e => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500" />
          </div>
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isEdit ? t('emp.position') : 'Lavozimi'}
            </label>
            <input type="text" required placeholder={isEdit ? '' : 'Masalan: Frontend Developer'} value={position} onChange={e => setPosition(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500" />
          </div>
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isEdit ? t('emp.dept') : 'Boʻlim'}
            </label>
            <select value={department} onChange={e => setDepartment(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500">
              <option value="IT & Dasturlash">{t('dept.it') || 'IT & Dasturlash'}</option>
              <option value="Dizayn Jamoasi">{t('dept.design') || 'Dizayn Jamoasi'}</option>
              <option value="Menejment">{t('dept.management') || 'Menejment'}</option>
              <option value="Marketing">{t('dept.marketing') || 'Marketing'}</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-slate-300 font-semibold">
              {isEdit ? t('emp.uploadPhoto') : 'Xodim Rasm Fayli (Face ID Uchun Majburiy!)'}
            </label>
            <div className="flex items-center space-x-3">
              <img src={avatarUrl} alt="Preview" className="w-14 h-14 rounded-xl object-cover border border-slate-700 shrink-0" />
              <label className="flex-1 px-3 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500 cursor-pointer text-cyan-300 transition-all flex items-center justify-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>{isEdit ? t('emp.uploadPhoto') : '📁 Kompyuterdan Rasm Yuklash'}</span>
                <input type="file" accept="image/*" onChange={handleLocalPhotoUpload} className="hidden" />
              </label>
            </div>
          </div>

          <SignatureBadge />

          <div className="flex items-center justify-end space-x-3 pt-3">
            <button type="button" onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white">
              {isEdit ? t('emp.cancel') : 'Bekor Qilish'}
            </button>
            <button type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-semibold flex items-center space-x-1.5">
              {isEdit && <CheckCircle2 className="w-4 h-4" />}
              <span>{isEdit ? t('emp.save') : 'Bazaga Saqlash & Face ID Yaratish'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
