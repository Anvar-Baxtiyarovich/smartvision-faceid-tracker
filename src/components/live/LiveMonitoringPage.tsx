import React, { useState, useRef } from 'react';
import { ShieldCheck, Sparkles, Shirt, PlayCircle, Clock, Rewind, FastForward, RefreshCw } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useCameraStore } from '../../store/useCameraStore';
import { useEmployeeStore } from '../../store/useEmployeeStore';

import CameraToolbar from './CameraToolbar';
import CameraGrid from './CameraGrid';
import DetectionSidebar from './DetectionSidebar';

export const LiveMonitoringPage: React.FC = () => {
  const { t } = useLanguage();
  const cameras = useCameraStore(s => s.cameras);
  const { employees, autoRegisterEmployee, triggerReIdDemo } = useEmployeeStore();
  
  const [selectedCameraId, setSelectedCameraId] = useState<string>(cameras[0]?.id || 'cam-1');
  const [viewMode, setViewMode] = useState<'SINGLE' | 'GRID_2X2'>('SINGLE');
  const [showZones, setShowZones] = useState<boolean>(true);
  const [showFaceLandmarks, setShowFaceLandmarks] = useState<boolean>(true);
  const [showNightVision, setShowNightVision] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simulateBackTurned, setSimulateBackTurned] = useState<boolean>(false);
  
  const [streamSource, setStreamSource] = useState<'SIMULATOR' | 'WEBCAM' | 'VIDEO_FILE' | 'RTSP_MJPEG'>('SIMULATOR');
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState<string | null>(null);
  const [playbackTimeSec, setPlaybackTimeSec] = useState<number>(14 * 3600 + 22 * 60);
  
  const [autoRegisterBanner, setAutoRegisterBanner] = useState<string | null>(null);
  const [reIdBanner, setReIdBanner] = useState<{ empName: string; confidence: number; type: string } | null>(null);
  const [playbackBanner, setPlaybackBanner] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rtspImgRef = useRef<HTMLImageElement | null>(null);

  const selectedCam = cameras.find(c => c.id === selectedCameraId) || cameras[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedVideoUrl(url);
      setStreamSource('VIDEO_FILE');
    }
  };

  const handleAutoRegister = () => {
    const randomIdNum = Math.floor(100 + Math.random() * 900);
    const newEmp = {
      id: `EMP-${randomIdNum}`,
      name: `Videodagi Xodim #${randomIdNum}`,
      position: "Noma'lum Lavozim (Tahrirlang)",
      department: 'IT & Dasturlash',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      registeredFace: true,
      currentStatus: 'DESK_WORKING' as const,
      currentCameraLocation: selectedCam.name,
      lastSeenTime: 'Hozirgina',
      deskWorkingSec: 120,
      deskIdleSec: 0,
      roomWalkingSec: 0,
      corridorSec: 0,
      reIdMatchesCount: 1,
      isAutoRegistered: true,
      faceColorSignature: [0.1, 0.2], // Mocked
      dailyOutfitSignature: [0.3, 0.4] // Mocked
    };
    autoRegisterEmployee(newEmp);
    setAutoRegisterBanner(`"Videodagi Xodim #${randomIdNum}" saqlandi!`);
    setTimeout(() => setAutoRegisterBanner(null), 8000);
  };

  const handleSeek = (timeStr: string) => {
    const parts = timeStr.split(':');
    if (parts.length >= 2) {
      const sec = Number(parts[0]) * 3600 + Number(parts[1]) * 60 + (parts[2] ? Number(parts[2]) : 0);
      setPlaybackTimeSec(sec);
      if (videoRef.current && videoRef.current.duration) {
        videoRef.current.currentTime = sec % Math.floor(videoRef.current.duration);
      }
      setPlaybackBanner(`Video hodisa vaqtiga (${timeStr}) o'tkazildi!`);
      setTimeout(() => setPlaybackBanner(null), 4000);
    }
  };

  const handleSimulateExitAndReturn = (emp: any) => {
    triggerReIdDemo(emp.id, 'Xona 101 Shift Kamerasi', 'DESK_WORKING');
    setReIdBanner({ empName: emp.name, confidence: 0.964, type: 'Cross-Camera Outfit Re-ID 👔' });
    setTimeout(() => setReIdBanner(null), 8000);
  };

  const faceIdCount = employees.filter(e => e.faceColorSignature && e.faceColorSignature.length > 0).length;
  const outfitCount = employees.filter(e => e.dailyOutfitSignature && e.dailyOutfitSignature.length > 0).length;

  return (
    <div className="space-y-6">
      {autoRegisterBanner && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950 via-indigo-950 to-slate-900 border-2 border-cyan-500/50 shadow-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h4 className="font-bold text-cyan-300">Yangi Xodim Bazaga Qo'shildi!</h4>
            <p className="text-xs text-slate-300 mt-0.5">{autoRegisterBanner}</p>
          </div>
        </div>
      )}

      {reIdBanner && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 border-2 border-purple-500/50 shadow-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
            <Shirt className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h4 className="font-bold text-purple-300">{reIdBanner.type} — Cosine: {(reIdBanner.confidence * 100).toFixed(1)}%</h4>
            <p className="text-xs text-slate-300 mt-0.5">
              <strong className="text-white">{reIdBanner.empName}</strong> kamerada aniqlandi — kiyim imzosi bo'yicha darhol taniy olindi!
            </p>
          </div>
        </div>
      )}

      {playbackBanner && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-cyan-950 to-slate-900 border-2 border-emerald-500/50 shadow-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
            <PlayCircle className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h4 className="font-bold text-emerald-300">Arxiv Video Timestamp Sakrashi</h4>
            <p className="text-xs text-slate-300 mt-0.5">{playbackBanner}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        faceIdCount > 0
          ? 'bg-gradient-to-r from-emerald-950/40 via-purple-950/30 to-emerald-950/40 border-purple-500/30'
          : 'bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/40 border-amber-500/30'
      }`}>
        <div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>{t('grid.engineHeader')}</span>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {faceIdCount} Face ID • {outfitCount} Re-ID
            </span>
          </h3>
        </div>
      </div>

      <CameraToolbar 
        viewMode={viewMode} setViewMode={setViewMode}
        streamSource={streamSource} setStreamSource={setStreamSource}
        showZones={showZones} setShowZones={setShowZones}
        showFaceLandmarks={showFaceLandmarks} setShowFaceLandmarks={setShowFaceLandmarks}
        showNightVision={showNightVision} setShowNightVision={setShowNightVision}
        isPlaying={isPlaying} setIsPlaying={setIsPlaying}
        simulateBackTurned={simulateBackTurned} setSimulateBackTurned={setSimulateBackTurned}
        selectedCameraId={selectedCameraId} setSelectedCameraId={setSelectedCameraId}
        onFileUpload={handleFileUpload} onAutoRegister={handleAutoRegister}
      />

      {/* Hidden elements for media source */}
      <video ref={videoRef} src={uploadedVideoUrl || undefined} crossOrigin="anonymous" loop muted playsInline className="hidden"
        onLoadedMetadata={() => { if (streamSource === 'VIDEO_FILE' && videoRef.current) videoRef.current.play(); }} />
      {streamSource === 'RTSP_MJPEG' && (
        <img ref={rtspImgRef} src={`http://localhost:8000/api/stream/${selectedCameraId}`} crossOrigin="anonymous" className="hidden" alt="RTSP" />
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-950 shadow-2xl">
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
              <div className="flex items-center space-x-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="font-bold text-white">
                  {viewMode === 'SINGLE' ? selectedCam.name : '2x2 MULTI-CAMERA MATRIX GRID'}
                </span>
              </div>
              <div className="flex items-center space-x-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-purple-300 font-mono">
                <Shirt className="w-4 h-4 text-purple-400" />
                <span>CROSS-CAMERA OUTFIT RE-ID FAOL</span>
              </div>
            </div>

            <CameraGrid
              viewMode={viewMode}
              selectedCameraId={selectedCameraId}
              onSelectCamera={(id) => { setSelectedCameraId(id); setViewMode('SINGLE'); }}
              streamSource={streamSource}
              showZones={showZones}
              showFaceLandmarks={showFaceLandmarks}
              showNightVision={showNightVision}
              isPlaying={isPlaying}
              videoRef={videoRef}
              rtspImgRef={rtspImgRef}
            />

            <div className="p-4 bg-slate-900/90 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-4 text-slate-300">
                  <span>{t('grid.source')}: <strong className="text-cyan-400">{streamSource}</strong></span>
                  <span>{t('grid.outfitCount')}: <strong className="text-purple-400">{outfitCount} {t('hud.people')}</strong></span>
                </div>
                <div className="text-slate-400 flex items-center space-x-2">
                  <span className="font-mono text-emerald-400 font-bold flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{t('grid.time')}: {new Date(playbackTimeSec * 1000).toISOString().substr(11, 8)}</span>
                  </span>
                </div>
              </div>

              {/* Interactive Video Timeline Slider */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center space-x-1 text-cyan-300 font-bold">
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Interactive Video Timeline (Arxiv Video Seeking)</span>
                  </span>
                  <span>00:00:00 ─── 12:00:00 ─── 23:59:59</span>
                </div>

                <div className="flex items-center space-x-3">
                  <button onClick={() => setPlaybackTimeSec(Math.max(0, playbackTimeSec - 15))} className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800">
                    <Rewind className="w-3.5 h-3.5" />
                  </button>
                  <input type="range" min={0} max={86399} value={playbackTimeSec} onChange={e => setPlaybackTimeSec(Number(e.target.value))} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400" />
                  <button onClick={() => setPlaybackTimeSec(Math.min(86399, playbackTimeSec + 15))} className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800">
                    <FastForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-white flex items-center space-x-2">
                <Shirt className="w-4 h-4 text-purple-400" />
                <span>Cross-Camera Outfit Re-ID</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {t('grid.reidSimDesc')}
              </p>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              {employees.slice(0, 3).map(emp => (
                <button key={emp.id} onClick={() => handleSimulateExitAndReturn(emp)}
                  className="px-3 py-1.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-medium transition-all flex items-center space-x-1.5">
                  <RefreshCw className="w-3 h-3 text-purple-400" />
                  <span>{emp.name.split(' ')[0]} (Outfit Re-ID)</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <DetectionSidebar onSeek={handleSeek} />
      </div>
    </div>
  );
};

export default LiveMonitoringPage;
