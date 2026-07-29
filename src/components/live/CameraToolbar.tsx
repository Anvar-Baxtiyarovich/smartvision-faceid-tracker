import React from 'react';
import { Square, Grid, Wifi, Webcam, Server, Upload, Shirt, UserPlus, Moon, Layers, Eye, Play, Pause } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useCameraStore } from '../../store/useCameraStore';

interface CameraToolbarProps {
  viewMode: 'SINGLE' | 'GRID_2X2';
  setViewMode: (mode: 'SINGLE' | 'GRID_2X2') => void;
  streamSource: 'SIMULATOR' | 'WEBCAM' | 'VIDEO_FILE' | 'RTSP_MJPEG';
  setStreamSource: (src: 'SIMULATOR' | 'WEBCAM' | 'VIDEO_FILE' | 'RTSP_MJPEG') => void;
  showZones: boolean;
  setShowZones: (val: boolean) => void;
  showFaceLandmarks: boolean;
  setShowFaceLandmarks: (val: boolean) => void;
  showNightVision: boolean;
  setShowNightVision: (val: boolean) => void;
  isPlaying: boolean;
  setIsPlaying: (val: boolean) => void;
  simulateBackTurned: boolean;
  setSimulateBackTurned: (val: boolean) => void;
  selectedCameraId: string;
  setSelectedCameraId: (id: string) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAutoRegister: () => void;
}

export const CameraToolbar: React.FC<CameraToolbarProps> = ({
  viewMode, setViewMode,
  streamSource, setStreamSource,
  showZones, setShowZones,
  showFaceLandmarks, setShowFaceLandmarks,
  showNightVision, setShowNightVision,
  isPlaying, setIsPlaying,
  simulateBackTurned, setSimulateBackTurned,
  selectedCameraId, setSelectedCameraId,
  onFileUpload, onAutoRegister
}) => {
  const { t } = useLanguage();
  const cameras = useCameraStore(s => s.cameras);

  return (
    <div className="space-y-4">
      {/* Stream Source & Layout Mode Selector */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Webcam className="w-4 h-4 text-cyan-400" />
            <span>{t('grid.streamSourceHeader')}</span>
          </h3>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto">
          <div className="flex items-center space-x-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => setViewMode('SINGLE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all ${
                viewMode === 'SINGLE' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Square className="w-3.5 h-3.5" />
              <span>{t('grid.single')}</span>
            </button>
            <button
              onClick={() => setViewMode('GRID_2X2')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all ${
                viewMode === 'GRID_2X2' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{t('grid.matrix')}</span>
            </button>
          </div>

          <button onClick={() => setStreamSource('SIMULATOR')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all ${
              streamSource === 'SIMULATOR' ? 'bg-indigo-600 text-white border-indigo-400 shadow' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}><Wifi className="w-3.5 h-3.5" /><span>{t('grid.sim')}</span></button>

          <button onClick={() => setStreamSource('WEBCAM')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all ${
              streamSource === 'WEBCAM' ? 'bg-emerald-600 text-white border-emerald-400 shadow' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}><Webcam className="w-3.5 h-3.5" /><span>{t('grid.webcam')}</span></button>

          <button onClick={() => setStreamSource('RTSP_MJPEG')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all ${
              streamSource === 'RTSP_MJPEG' ? 'bg-orange-600 text-white border-orange-400 shadow' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}><Server className="w-3.5 h-3.5" /><span>{t('grid.rtsp')}</span></button>

          <label className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all cursor-pointer ${
            streamSource === 'VIDEO_FILE' ? 'bg-purple-600 text-white border-purple-400 shadow' : 'bg-slate-950 text-slate-400 border-slate-800'
          }`}><Upload className="w-3.5 h-3.5" /><span>{t('grid.uploadVideo')}</span>
            <input type="file" accept="video/*" onChange={onFileUpload} className="hidden" />
          </label>
        </div>
      </div>

      {/* Camera Switcher & Test Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 md:pb-0">
          {cameras.map(cam => {
            const displayName = cam.id === 'cam-1' ? t('cam.cam1Name') : cam.id === 'cam-2' ? t('cam.cam2Name') : cam.id === 'cam-3' ? t('cam.cam3Name') : cam.name;
            return (
              <button key={cam.id} onClick={() => { setSelectedCameraId(cam.id); setViewMode('SINGLE'); }}
                className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-xl border text-xs font-medium transition-all shrink-0 ${
                  selectedCameraId === cam.id && viewMode === 'SINGLE'
                    ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 border-cyan-400/50 text-white shadow-lg shadow-cyan-600/20'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}>
                <div className={`w-2 h-2 rounded-full ${cam.status === 'ONLINE' ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
                <span>{displayName}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-3">
          {/* Back-Turned Outfit Test Toggle */}
          <button
            onClick={() => setSimulateBackTurned(!simulateBackTurned)}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 border transition-all ${
              simulateBackTurned
                ? 'bg-purple-600 text-white border-purple-400 shadow-lg shadow-purple-600/30 animate-pulse'
                : 'bg-slate-950 text-purple-300 border-purple-500/40 hover:bg-slate-800'
            }`}
            title="Kameraga teskari turish holatini sinash"
          >
            <Shirt className="w-4 h-4 text-purple-300" />
            <span>{simulateBackTurned ? '🔄 Re-ID Active' : t('grid.turnBack')}</span>
          </button>

          {(streamSource === 'VIDEO_FILE' || streamSource === 'WEBCAM') && (
            <button onClick={onAutoRegister}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs font-bold transition-all shadow-lg shadow-amber-600/25 flex items-center space-x-1.5 border border-amber-400/40">
              <UserPlus className="w-4 h-4" /><span>{t('emp.add')}</span>
            </button>
          )}
          <button onClick={() => setShowNightVision(!showNightVision)}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-1.5 border transition-all ${
              showNightVision ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/30 animate-pulse' : 'bg-slate-950 text-emerald-400 border-slate-800'
            }`} title="CLAHE Contrast">
            <Moon className="w-3.5 h-3.5" /><span>{t('grid.nightVision')}</span>
          </button>
          <button onClick={() => setShowZones(!showZones)}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-1.5 border transition-all ${
              showZones ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}><Layers className="w-3.5 h-3.5" /><span>{t('grid.zones')}</span></button>
          <button onClick={() => setShowFaceLandmarks(!showFaceLandmarks)}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-1.5 border transition-all ${
              showFaceLandmarks ? 'bg-cyan-600/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}><Eye className="w-3.5 h-3.5" /><span>3D Face Mesh</span></button>
          <button onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700">
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraToolbar;
