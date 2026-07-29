export type ActivityState = 'DESK_WORKING' | 'DESK_IDLE' | 'ROOM_WALKING' | 'CORRIDOR_WALKING' | 'OFFSITE';

export type UserRole = 'ADMIN' | 'MANAGER' | 'SECURITY';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface DetectionZone {
  id: string;
  name: string;
  type: 'DESK' | 'CORRIDOR' | 'ROOM';
  coordinates: { x: number; y: number; width: number; height: number };
}

export interface IPCamera {
  id: string;
  name: string;
  rtspUrl: string;
  ip: string;
  port: number;
  location: string;
  zoneType: 'DESK' | 'CORRIDOR' | 'ROOM';
  status: 'ONLINE' | 'OFFLINE' | 'CONNECTING';
  fps: number;
  resolution: string;
  activeDetections: number;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  avatar: string;
  registeredFace: boolean;
  faceEmbeddingVector: number[];
  currentStatus: ActivityState;
  currentCameraLocation: string;
  lastSeenTime: string;
  deskWorkingSec: number;
  deskIdleSec: number;
  roomWalkingSec: number;
  corridorSec: number;
  reIdMatchesCount: number;
  isAutoRegistered?: boolean;
  faceColorSignature?: number[]; // 432-D color grid signature for browser face matching
  dailyOutfitSignature?: number[]; // 384-D torso/attire signature captured during daily check-in
  outfitCapturedTime?: string;
}

export interface ActivityLog {
  id: string;
  employeeId: string;
  employeeName: string;
  timestamp: string;
  eventType: 'ENTER_ZONE' | 'EXIT_ZONE' | 'STATE_CHANGE' | 'RE_IDENTIFIED' | 'AUTO_REGISTERED';
  previousState?: ActivityState;
  newState: ActivityState;
  cameraName: string;
  confidenceScore: number;
  details: string;
}

export interface AISettings {
  cosineThreshold: number;
  yoloConfidence: number;
  idleTimeoutSec: number;
  reIdWindowMin: number;
}
