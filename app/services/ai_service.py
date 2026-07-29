import numpy as np
import logging

logger = logging.getLogger(__name__)

class FaceAIService:
    def __init__(self):
        self.enabled = False
        try:
            # Try to load InsightFace or just run in mock mode
            import insightface
            self.model = insightface.app.FaceAnalysis(name='buffalo_l')
            self.model.prepare(ctx_id=0, det_size=(640, 640))
            self.enabled = True
            logger.info("InsightFace model loaded successfully.")
        except ImportError:
            logger.warning("InsightFace not installed. Running AI Service in Mock/Demo mode.")
        except Exception as e:
            logger.error(f"Error loading AI model: {e}")

    async def get_embedding(self, image_bytes: bytes) -> list[float]:
        """
        Process image bytes and return a 512-D embedding vector.
        """
        if not self.enabled:
            # Mock mode: return random 512-D vector
            import asyncio
            await asyncio.sleep(0.5) # Simulate processing time
            vec = np.random.rand(512).tolist()
            # Normalize vector
            norm = np.linalg.norm(vec)
            return (vec / norm).tolist()
            
        try:
            import cv2
            np_arr = np.frombuffer(image_bytes, np.uint8)
            img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
            faces = self.model.get(img)
            if not faces:
                return []
            
            # Return the embedding of the most prominent face
            best_face = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0]) * (f.bbox[3]-f.bbox[1]))
            vec = best_face.normed_embedding.tolist()
            return vec
        except Exception as e:
            logger.error(f"Embedding error: {e}")
            return []

    async def detect_faces(self, image_bytes: bytes) -> list[dict]:
        """
        Detect faces and return bounding boxes and embeddings.
        """
        if not self.enabled:
            import asyncio
            await asyncio.sleep(0.1)
            return []

        try:
            import cv2
            np_arr = np.frombuffer(image_bytes, np.uint8)
            img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
            faces = self.model.get(img)
            
            results = []
            for face in faces:
                results.append({
                    "bbox": [int(x) for x in face.bbox],
                    "confidence": float(face.det_score),
                    "embedding": face.normed_embedding.tolist()
                })
            return results
        except Exception as e:
            logger.error(f"Detection error: {e}")
            return []

ai_service = FaceAIService()
