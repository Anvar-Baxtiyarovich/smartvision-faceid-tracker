# SmartVision Workplace Face ID Tracker v3.0

An enterprise-ready, AI-powered workplace attendance and analytics system. 

## Features
- **Real-Time Detection:** YOLO and InsightFace models to detect and track employees.
- **RTSP Streaming:** Asynchronous WebSocket and MJPEG streams for zero-lag live feeds.
- **Robust Backend:** FastAPI with PostgreSQL and pgvector for lightning-fast facial similarity search.
- **Modern Frontend:** React 19 + Vite 8, Zustand State Management, React Router v7.
- **Role-Based Access Control:** Admin, Manager, and Security roles with JWT authentication.
- **Analytics & Export:** PapaParse and jsPDF for printable compliance reports.
- **Telegram Alerts:** Real-time push notifications for unknown persons.

## Architecture
- **Frontend:** React, Zustand, TailwindCSS, Vite
- **Backend:** FastAPI, SQLAlchemy, Alembic, OpenCV, python-jose, passlib
- **Database:** PostgreSQL (with `pgvector`), Redis
- **Containerization:** Docker Compose

## Quick Start (Docker)
1. Clone the repository.
2. Run `start.bat` (or manually run `docker-compose up -d db redis` and start the backend/frontend).
3. Open `http://localhost:5173`.

## API Documentation
Once the backend is running, you can view the auto-generated Swagger UI docs at:
`http://localhost:8000/docs`

## Scripts
- `npm run dev` - Start Frontend
- `npm run build` - Build Frontend
- `npm run test` - Run Vitest
- `npm run e2e` - Run Playwright tests
- `uvicorn app.main:app --reload` - Start Backend

## CI/CD
This project uses GitHub Actions for continuous integration. On every push, it automatically lints the code, runs the test suite, and builds the Docker containers.
