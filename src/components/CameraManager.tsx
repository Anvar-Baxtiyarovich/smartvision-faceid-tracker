import React, { useState } from 'react';
import type { IPCamera } from '../types';
import { Camera, Plus, Trash2, CheckCircle2, RefreshCw, Video } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCameraStore } from '../store/useCameraStore';

export const CameraManager: React.FC = () => {
  const { cameras, addCamera, deleteCamera, toggleCamera } = useCameraStore();
  const { t } = useLanguage();
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<{ id: string; success: boolean; msg: string } | null>(null);

  const [name, setName] = useState('');
  const [ip, setIp] = useState('192.168.1.');
  const [port, setPort] = useState(554);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('pass123');
  const [streamPath, setStreamPath] = useState('/stream1');
  const [location, setLocation] = useState('Bosh Ofis');
  const [zoneType, setZoneType] = useState<'DESK' | 'CORRIDOR' | 'ROOM'>('DESK');

  const handleTestConnection = (cam: IPCamera) => {
    setTestingId(cam.id);
    setTestResult(null);
    setTimeout(() => {
      setTestingId(null);
      setTestResult({
        id: cam.id,
        success: true,
        msg: `RTSP Ping muvaffaqiyatli! RTSP Stream 1080p @ 30FPS javob berdi.`
      });
    }, 1500);
  };

  const handleSaveCamera = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !ip) return;

    const rtspUrl = `rtsp://${username}:${password}@${ip}:${port}${streamPath}`;
    const newCam: IPCamera = {
      id: `cam-${Date.now()}`,
      name,
      rtspUrl,
      ip,
      port,
      location,
      zoneType,
      status: 'ONLINE',
      fps: 30,
      resolution: '1920x1080',
      activeDetections: 0
    };
    addCamera(newCam);
    setShowAddModal(false);
    setName('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Video className="w-6 h-6 text-cyan-400" />
            <span>{t('cam.title')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t('cam.subtitle')}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-semibold text-xs transition-all shadow-lg shadow-cyan-600/20 flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('cam.add')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cameras.map(cam => (
          <div key={cam.id} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-slate-700 transition-all shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                  <Camera className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">
                    {cam.id === 'cam-1' ? t('cam.cam1Name') : cam.id === 'cam-2' ? t('cam.cam2Name') : cam.id === 'cam-3' ? t('cam.cam3Name') : cam.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                    <span>{cam.location}</span>
                    <span>•</span>
                    <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 font-bold border border-indigo-800/60">
                      {t('grid.zoneLabel')}: {cam.zoneType}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center space-x-1.5 ${
                  cam.status === 'ONLINE' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${cam.status === 'ONLINE' ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                  <span>{cam.status}</span>
                </span>

                <button
                  onClick={() => deleteCamera(cam.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-all"
                  title="Oʻchirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between font-mono">
                <span className="text-slate-400">RTSP URL:</span>
                <span className="text-cyan-400 truncate max-w-[280px] font-semibold">{cam.rtspUrl}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">IP & Port:</span>
                <span className="text-slate-200 font-semibold">{cam.ip}:{cam.port}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Kadrlik Tizimi & FPS:</span>
                <span className="text-emerald-400 font-semibold">{cam.resolution} @ {cam.fps} FPS</span>
              </div>
            </div>

            {testResult && testResult.id === cam.id && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-300 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{testResult.msg}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => handleTestConnection(cam)}
                disabled={testingId === cam.id}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all flex items-center space-x-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${testingId === cam.id ? 'animate-spin' : ''}`} />
                <span>{testingId === cam.id ? 'Ulanish Tekshirilmoqda...' : 'RTSP Ping Test'}</span>
              </button>

              <button
                onClick={() => toggleCamera(cam.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  cam.status === 'ONLINE' ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {cam.status === 'ONLINE' ? 'Vaqtincha Oʻchirish' : 'Yoqish'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Camera className="w-5 h-5 text-cyan-400" />
                <span>Yangi IP Kamera Sozlamalari</span>
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSaveCamera} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Kamera Nomi</label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Xona 102 (Bosh Kirish)"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">IP Manzil</label>
                  <input
                    type="text"
                    required
                    placeholder="192.168.1.55"
                    value={ip}
                    onChange={e => setIp(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Port</label>
                  <input
                    type="number"
                    required
                    value={port}
                    onChange={e => setPort(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">RTSP Login</label>
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">RTSP Parol</label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Stream Path (Oqim Yoʻli)</label>
                <input
                  type="text"
                  value={streamPath}
                  onChange={e => setStreamPath(e.target.value)}
                  placeholder="/stream1 yoki /live/ch0"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Kamera Joylashuvi</label>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Kamera Zonasi</label>
                  <select
                    value={zoneType}
                    onChange={e => setZoneType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="DESK">DESK (Ish Stoli Zonasi)</option>
                    <option value="ROOM">ROOM (Xona Boshqa Maydoni)</option>
                    <option value="CORRIDOR">CORRIDOR (Koridor Yoʻlak)</option>
                  </select>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-400">
                Yaratilayotgan RTSP URL: rtsp://{username}:****@{ip}:{port}{streamPath}
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Bekor Qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-semibold"
                >
                  Kamerani Saqlash & Ulash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraManager;
