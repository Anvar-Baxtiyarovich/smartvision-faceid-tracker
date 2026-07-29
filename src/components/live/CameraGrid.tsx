import React from 'react';
import CameraFeed from './CameraFeed';
import { useCameraStore } from '../../store/useCameraStore';

interface CameraGridProps {
  viewMode: 'SINGLE' | 'GRID_2X2';
  selectedCameraId: string;
  onSelectCamera: (id: string) => void;
  streamSource: 'SIMULATOR' | 'WEBCAM' | 'VIDEO_FILE' | 'RTSP_MJPEG';
  showZones: boolean;
  showFaceLandmarks: boolean;
  showNightVision: boolean;
  isPlaying: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  rtspImgRef?: React.RefObject<HTMLImageElement | null>;
}

export const CameraGrid: React.FC<CameraGridProps> = ({
  viewMode,
  selectedCameraId,
  onSelectCamera,
  streamSource,
  showZones,
  showFaceLandmarks,
  showNightVision,
  isPlaying,
  videoRef,
  rtspImgRef
}) => {
  const cameras = useCameraStore(s => s.cameras);
  
  if (viewMode === 'SINGLE') {
    const cam = cameras.find(c => c.id === selectedCameraId) || cameras[0];
    return (
      <div className="w-full h-auto">
        <CameraFeed
          cam={cam}
          isMainWebcam={true}
          streamSource={streamSource}
          showZones={showZones}
          showFaceLandmarks={showFaceLandmarks}
          showNightVision={showNightVision}
          isPlaying={isPlaying}
          videoRef={videoRef}
          rtspImgRef={rtspImgRef}
        />
      </div>
    );
  }

  // GRID_2X2
  return (
    <div className="grid grid-cols-2 grid-rows-2 w-full h-auto aspect-video">
      {cameras.slice(0, 4).map(cam => (
        <div key={cam.id} className="border border-slate-800">
          <CameraFeed
            cam={cam}
            isMainWebcam={cam.id === selectedCameraId}
            streamSource={streamSource}
            showZones={showZones}
            showFaceLandmarks={showFaceLandmarks}
            showNightVision={showNightVision}
            isPlaying={isPlaying}
            videoRef={videoRef}
            rtspImgRef={rtspImgRef}
            onClick={() => onSelectCamera(cam.id)}
            isGrid={true}
          />
        </div>
      ))}
    </div>
  );
};

export default CameraGrid;
