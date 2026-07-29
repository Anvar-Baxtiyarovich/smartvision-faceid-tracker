import asyncio
import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from typing import Dict, Any

from app.schemas.schemas import AlertRequest
from app.api.deps import get_current_user
from app.services.telegram_service import telegram_service

router = APIRouter()

@router.post("/alert")
async def send_alert(req: AlertRequest, current_user = Depends(get_current_user)):
    success = await telegram_service.send_alert(
        camera_name=req.camera_name,
        timestamp=req.timestamp,
        image_base64=req.image_base64
    )
    if success:
        return {"status": "SUCCESS", "message": "Alert sent"}
    return {"status": "FAILED", "message": "Could not send alert"}

@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            await asyncio.sleep(2)
            dummy_data: Dict[str, Any] = {
                "event": "detection",
                "employee_id": 1,
                "confidence": 0.95,
                "camera": "Front Door",
                "timestamp": "2023-10-10T12:00:00Z"
            }
            await websocket.send_text(json.dumps(dummy_data))
    except WebSocketDisconnect:
        print("WebSocket client disconnected")
