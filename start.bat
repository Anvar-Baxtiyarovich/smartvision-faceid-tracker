@echo off
echo ========================================================
echo SmartVision Enterprise AI - Startup (v3.0)
echo ========================================================

echo [1/3] Starting Backend Services (Docker Compose)...
docker-compose up -d db redis

echo [2/3] Installing Backend Requirements...
pip install -r requirements.txt

echo [3/3] Starting Backend Server...
start cmd /k "uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

echo [4/3] Starting Frontend Dev Server...
npm install
npm run dev
