import React, { useRef, useEffect } from 'react';
import type { IPCamera } from '../../types';

interface CameraFeedProps {
  cam: IPCamera;
  isMainWebcam: boolean;
  streamSource: 'SIMULATOR' | 'WEBCAM' | 'VIDEO_FILE' | 'RTSP_MJPEG';
  showZones: boolean;
  showFaceLandmarks: boolean;
  showNightVision: boolean;
  isPlaying: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  rtspImgRef?: React.RefObject<HTMLImageElement | null>;
  onClick?: () => void;
  isGrid?: boolean;
}

export const CameraFeed: React.FC<CameraFeedProps> = ({
  cam,
  isMainWebcam,
  streamSource,
  showZones,
  showFaceLandmarks,
  showNightVision,
  isPlaying,
  videoRef,
  rtspImgRef,
  onClick,
  isGrid = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Here we'll simulate or render the actual frame for this specific feed.
  // We removed the complex setInterval logic, preparing for WebSocket driven bounding boxes.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let tick = 0;

    const render = () => {
      tick += 0.03;
      const tw = canvas.width;
      const th = canvas.height;

      ctx.clearRect(0, 0, tw, th);
      
      // Draw stream
      if (isMainWebcam && (streamSource === 'WEBCAM' || streamSource === 'VIDEO_FILE' || streamSource === 'RTSP_MJPEG')) {
        if (streamSource === 'RTSP_MJPEG') {
           const img = rtspImgRef?.current;
           if (img && img.complete) {
             ctx.drawImage(img, 0, 0, tw, th);
           }
        } else {
            const video = videoRef?.current;
            if (video && video.readyState >= 2) {
              ctx.drawImage(video, 0, 0, tw, th);
            } else {
              ctx.fillStyle = '#090d16';
              ctx.fillRect(0, 0, tw, th);
            }
        }
      } else {
        // Simulator Background
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, tw, th);
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for (let x = 0; x < tw; x += 30) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, th); ctx.stroke();
        }
        for (let y = 0; y < th; y += 30) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(tw, y); ctx.stroke();
        }
      }

      // Draw zones
      if (showZones) {
        ctx.setLineDash([4, 4]);
        if (cam.zoneType === 'DESK') {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.5)';
          ctx.fillRect(tw * 0.1, th * 0.25, tw * 0.35, th * 0.55);
          ctx.strokeRect(tw * 0.1, th * 0.25, tw * 0.35, th * 0.55);
          ctx.fillStyle = '#10b981'; ctx.font = 'bold 10px Inter, sans-serif';
          ctx.fillText('STOL 1', tw * 0.12, th * 0.35);

          ctx.fillRect(tw * 0.55, th * 0.25, tw * 0.35, th * 0.55);
          ctx.strokeRect(tw * 0.55, th * 0.25, tw * 0.35, th * 0.55);
          ctx.fillText('STOL 2', tw * 0.57, th * 0.35);
        } else if (cam.zoneType === 'CORRIDOR') {
          ctx.fillStyle = 'rgba(168, 85, 247, 0.08)';
          ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
          ctx.fillRect(tw * 0.1, th * 0.2, tw * 0.8, th * 0.6);
          ctx.strokeRect(tw * 0.1, th * 0.2, tw * 0.8, th * 0.6);
          ctx.fillStyle = '#a855f7'; ctx.font = 'bold 10px Inter, sans-serif';
          ctx.fillText('KORIDOR ZONA (CROSS-CAMERA RE-ID)', tw * 0.12, th * 0.3);
        } else {
          ctx.fillStyle = 'rgba(59, 130, 246, 0.08)';
          ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
          ctx.fillRect(tw * 0.1, th * 0.15, tw * 0.8, th * 0.7);
          ctx.strokeRect(tw * 0.1, th * 0.15, tw * 0.8, th * 0.7);
          ctx.fillStyle = '#3b82f6'; ctx.font = 'bold 10px Inter, sans-serif';
          ctx.fillText('XONA HARAKAT MAYDONI', tw * 0.12, th * 0.25);
        }
        ctx.setLineDash([]);
      }

      // Simulate a person moving for visual feedback if simulator is on
      if (!(isMainWebcam && (streamSource === 'WEBCAM' || streamSource === 'VIDEO_FILE'))) {
        const simSpeed = cam.id === 'cam-1' ? 0.5 : cam.id === 'cam-2' ? 0.8 : 0.4;
        const px = tw * 0.3 + Math.sin(tick * simSpeed) * (tw * 0.15);
        const py = th * 0.35 + Math.cos(tick * simSpeed) * (th * 0.08);
        const pw = tw * 0.18;
        const ph = th * 0.45;

        ctx.strokeStyle = cam.zoneType === 'DESK' ? '#06b6d4' : cam.zoneType === 'CORRIDOR' ? '#a855f7' : '#3b82f6';
        ctx.lineWidth = 2;
        ctx.strokeRect(px, py, pw, ph);

        const fx = px + pw * 0.2;
        const fy = py + ph * 0.08;
        const fw = pw * 0.6;
        const fh = ph * 0.45;
        ctx.strokeStyle = '#10b981'; ctx.strokeRect(fx, fy, fw, fh);

        const empName = cam.id === 'cam-1' ? 'Jasur Alimov' : cam.id === 'cam-2' ? 'Dilnoza Boboyeva' : cam.id === 'cam-3' ? 'Sardor Raximov' : 'Malika Sharipova';
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(px - 5, Math.max(5, py - 24), Math.min(tw - 10, 180), 20);
        ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 10px Inter, sans-serif';
        const labelStr = cam.zoneType === 'CORRIDOR' ? `${empName} (Re-ID)` : empName;
        ctx.fillText(labelStr, px, Math.max(18, py - 10));
      }

      // Camera HUD Header
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(8, 8, Math.min(tw - 16, 240), 24);
      ctx.fillStyle = '#10b981'; ctx.font = 'bold 10px monospace';
      ctx.fillText(`● ${cam.name}`, 14, 24);

      if (showNightVision) {
        // Night vision effect removed for backend integration
      }

      if (isPlaying) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [cam, isMainWebcam, streamSource, showZones, showFaceLandmarks, showNightVision, isPlaying]);

  return (
    <div className={`relative ${isGrid ? 'cursor-pointer' : ''}`} onClick={onClick}>
      <canvas
        ref={canvasRef}
        width={isGrid ? 400 : 800}
        height={isGrid ? 225 : 450}
        className="w-full h-full object-cover block"
      />
    </div>
  );
};

export default CameraFeed;
