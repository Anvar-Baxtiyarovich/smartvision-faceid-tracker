import cv2
import asyncio
import numpy as np
import logging
from typing import AsyncGenerator

logger = logging.getLogger(__name__)

class RTSPStreamer:
    def __init__(self):
        # Store active streams to avoid opening the same camera multiple times
        self.active_streams = {}

    async def get_stream(self, rtsp_url: str) -> AsyncGenerator[bytes, None]:
        """
        Async generator yielding MJPEG frames for a given RTSP URL.
        """
        # Note: OpenCV is synchronous, so we run the read in a separate thread.
        # However, for simplicity in FastAPI without heavy thread management, 
        # we will use asyncio.sleep to yield control. In a true prod env, 
        # we'd use aiortc or run cv2 in a ThreadPoolExecutor.
        
        cap = cv2.VideoCapture(rtsp_url)
        if not cap.isOpened():
            logger.warning(f"Could not open RTSP stream: {rtsp_url}. Generating mock stream.")
            # Yield mock stream
            while True:
                img = np.zeros((450, 800, 3), dtype=np.uint8)
                cv2.putText(img, "SmartVision RTSP Transcoder", (50, 220),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 200), 2)
                cv2.putText(img, f"Status: Connecting to {rtsp_url}...", (50, 270),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, (180, 180, 180), 1)
                ret, buffer = cv2.imencode('.jpg', img)
                frame_bytes = buffer.tobytes()
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')
                await asyncio.sleep(0.1)

        try:
            while True:
                # To prevent blocking the event loop entirely, we read quickly 
                # and sleep. In production, consider `await asyncio.to_thread(cap.read)`
                success, frame = cap.read()
                if not success:
                    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
                    await asyncio.sleep(0.05)
                    continue
                
                # Resize frame to standard 800x450 canvas resolution to save bandwidth
                frame = cv2.resize(frame, (800, 450))
                ret, buffer = cv2.imencode('.jpg', frame, [int(cv2.IMWRITE_JPEG_QUALITY), 80])
                frame_bytes = buffer.tobytes()
                
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')
                
                # Yield control back to event loop for 30fps max
                await asyncio.sleep(0.033)
        finally:
            cap.release()

rtsp_streamer = RTSPStreamer()
