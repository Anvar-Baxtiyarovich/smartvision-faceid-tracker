from fastapi import APIRouter, Depends, Query
from fastapi.responses import StreamingResponse
from app.services.rtsp_service import rtsp_streamer
from app.api.deps import get_current_user

router = APIRouter()

@router.get("/{camera_id}")
async def stream_camera(
    camera_id: str, 
    rtsp_url: str = Query("rtsp://mock"),
    current_user = Depends(get_current_user)
):
    """
    Returns a Multipart MJPEG stream for the given RTSP URL.
    Protected by JWT auth.
    """
    return StreamingResponse(
        rtsp_streamer.get_stream(rtsp_url),
        media_type="multipart/x-mixed-replace; boundary=frame"
    )
