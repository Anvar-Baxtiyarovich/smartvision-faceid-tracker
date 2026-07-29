import logging
import asyncio
from typing import Optional

logger = logging.getLogger(__name__)

class TelegramAlertService:
    def __init__(self):
        from app.core.config import settings
        self.bot_token = getattr(settings, 'TELEGRAM_BOT_TOKEN', None)
        self.chat_id = getattr(settings, 'TELEGRAM_CHAT_ID', None)
        self.enabled = bool(self.bot_token and self.chat_id)
        
        if self.enabled:
            from telegram import Bot
            self.bot = Bot(token=self.bot_token)
            logger.info("Telegram Alert Service Initialized.")
        else:
            logger.warning("Telegram Bot Token or Chat ID not set. Alerts will be logged only.")

    async def send_alert(self, camera_name: str, timestamp: str, image_base64: str) -> bool:
        """
        Sends an alert to the configured Telegram chat.
        """
        message = f"🚨 *TREVOGA!*\n\n📹 *Kamera:* {camera_name}\n🕒 *Vaqt:* {timestamp}\n⚠️ Noma'lum shaxs aniqlandi!"
        
        if not self.enabled:
            logger.info(f"[MOCK TELEGRAM] Sending to chat: {message}")
            return True
            
        try:
            import base64
            image_data = base64.b64decode(image_base64.split(',')[1] if ',' in image_base64 else image_base64)
            await self.bot.send_photo(
                chat_id=self.chat_id,
                photo=image_data,
                caption=message,
                parse_mode='Markdown'
            )
            return True
        except Exception as e:
            logger.error(f"Failed to send Telegram alert: {e}")
            return False

telegram_service = TelegramAlertService()
