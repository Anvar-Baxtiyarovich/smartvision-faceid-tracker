import type { Employee, IPCamera, ActivityLog, AISettings } from '../types';

export const INITIAL_CAMERAS: IPCamera[] = [
  {
    id: 'cam-1',
    name: 'Xona 101 (Keng Burchakli IP Kamera - 12 ta stolni qamrab oladi)',
    rtspUrl: 'rtsp://admin:pass123@192.168.1.50:554/stream1',
    ip: '192.168.1.50',
    port: 554,
    location: 'Xona 101 Shift Kamerasi',
    zoneType: 'ROOM',
    status: 'ONLINE',
    fps: 28,
    resolution: '1920x1080',
    activeDetections: 3
  },
  {
    id: 'cam-2',
    name: 'Xona 102 (Dasturchilar Xonasi IP Kamera)',
    rtspUrl: 'rtsp://admin:pass123@192.168.1.51:554/stream1',
    ip: '192.168.1.51',
    port: 554,
    location: 'Xona 102 Shift Kamerasi',
    zoneType: 'ROOM',
    status: 'ONLINE',
    fps: 30,
    resolution: '1920x1080',
    activeDetections: 2
  },
  {
    id: 'cam-3',
    name: 'Bosh Koridor (Asosiy Yoʻlak IP Kamera)',
    rtspUrl: 'rtsp://admin:pass123@192.168.1.52:554/live/ch0',
    ip: '192.168.1.52',
    port: 554,
    location: '1-Qavat Koridor',
    zoneType: 'CORRIDOR',
    status: 'ONLINE',
    fps: 25,
    resolution: '2560x1440',
    activeDetections: 2
  }
];

const generateMockEmbedding = (seed: number): number[] => {
  const vec: number[] = [];
  for (let i = 0; i < 768; i++) {
    vec.push(Number((Math.sin(seed + i) * 0.5 + 0.5).toFixed(4)));
  }
  return vec;
};

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-101',
    name: 'Jasur Alimov',
    position: 'Senior Backend Developer',
    department: 'IT & Dasturlash',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    registeredFace: true,
    faceEmbeddingVector: generateMockEmbedding(101),
    currentStatus: 'DESK_WORKING',
    currentCameraLocation: 'Xona 101 (Shift Kamerasi)',
    lastSeenTime: 'Hozirgina',
    deskWorkingSec: 18450,
    deskIdleSec: 2100,
    roomWalkingSec: 1500,
    corridorSec: 1800,
    reIdMatchesCount: 14
  },
  {
    id: 'EMP-102',
    name: 'Malika Sharipova',
    position: 'Lead UI/UX Designer',
    department: 'Dizayn Jamoasi',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    registeredFace: true,
    faceEmbeddingVector: generateMockEmbedding(102),
    currentStatus: 'DESK_WORKING',
    currentCameraLocation: 'Xona 101 (Shift Kamerasi)',
    lastSeenTime: 'Hozirgina',
    deskWorkingSec: 16200,
    deskIdleSec: 1200,
    roomWalkingSec: 2700,
    corridorSec: 1500,
    reIdMatchesCount: 9
  },
  {
    id: 'EMP-103',
    name: 'Sardor Raximov',
    position: 'Full Stack Engineer',
    department: 'IT & Dasturlash',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    registeredFace: true,
    faceEmbeddingVector: generateMockEmbedding(103),
    currentStatus: 'DESK_IDLE',
    currentCameraLocation: 'Xona 101 (Shift Kamerasi)',
    lastSeenTime: '2 daqiqa oldin',
    deskWorkingSec: 12600,
    deskIdleSec: 4800,
    roomWalkingSec: 1800,
    corridorSec: 2400,
    reIdMatchesCount: 18
  },
  {
    id: 'EMP-104',
    name: 'Dilnoza Boboyeva',
    position: 'Project Manager',
    department: 'Menejment',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    registeredFace: true,
    faceEmbeddingVector: generateMockEmbedding(104),
    currentStatus: 'CORRIDOR_WALKING',
    currentCameraLocation: 'Bosh Koridor Kamera',
    lastSeenTime: 'Hozirgina',
    deskWorkingSec: 9000,
    deskIdleSec: 1500,
    roomWalkingSec: 3600,
    corridorSec: 5400,
    reIdMatchesCount: 22
  },
  {
    id: 'EMP-105',
    name: 'Bekzod Toshmatov',
    position: 'QA Automation Engineer',
    department: 'IT & Dasturlash',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    registeredFace: true,
    faceEmbeddingVector: generateMockEmbedding(105),
    currentStatus: 'OFFSITE',
    currentCameraLocation: 'Tizimda yoʻq (Tashqarida)',
    lastSeenTime: '45 daqiqa oldin',
    deskWorkingSec: 14400,
    deskIdleSec: 900,
    roomWalkingSec: 1200,
    corridorSec: 1800,
    reIdMatchesCount: 11
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    employeeId: 'EMP-101',
    employeeName: 'Jasur Alimov',
    timestamp: '10:52:14',
    eventType: 'RE_IDENTIFIED',
    newState: 'DESK_WORKING',
    cameraName: 'Xona 101 Shift Kamerasi',
    confidenceScore: 0.964,
    details: 'Xonaga qaytib kirdi (Face ID Re-ID mos keldi: Cosine similarity 0.964). Yangi ID berilmadi, EMP-101 ga biriktirildi.'
  },
  {
    id: 'log-2',
    employeeId: 'EMP-104',
    employeeName: 'Dilnoza Boboyeva',
    timestamp: '10:50:02',
    eventType: 'STATE_CHANGE',
    previousState: 'ROOM_WALKING',
    newState: 'CORRIDOR_WALKING',
    cameraName: 'Bosh Koridor Kamera',
    confidenceScore: 0.941,
    details: 'Xonadan koridor kamerasiga oʻtdi. Koridor vaqti hisoblanmoqda.'
  }
];

export const INITIAL_SETTINGS: AISettings = {
  cosineThreshold: 0.45,
  yoloConfidence: 0.50,
  idleTimeoutSec: 180,
  reIdWindowMin: 60
};
