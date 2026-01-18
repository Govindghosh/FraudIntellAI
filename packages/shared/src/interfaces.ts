export enum EventType {
  LOGIN = 'LOGIN',
  TRANSACTION = 'TRANSACTION',
  KYC_SUBMISSION = 'KYC_SUBMISSION',
  DEVICE_STAMP = 'DEVICE_STAMP',
  CHAT_MESSAGE = 'CHAT_MESSAGE',
  WITHDRAWAL = 'WITHDRAWAL',
  HEARTBEAT = 'HEARTBEAT'
}

export interface DeviceContext {
  deviceId: string;
  userAgent: string;
  screenResolution: string;
  language: string;
  timezone: string;
  isVpn?: boolean;
}

export interface NetworkContext {
  ip: string;
  geo?: {
    city: string;
    country: string;
    lat: number;
    lon: number;
  };
}

export interface BehaviorData {
  typingSpeed?: number;
  typingRhythm?: number[]; // Inter-key latencies
  responseDelay?: number;
  scrollSpeed?: number;
  clickCount?: number;
}

export interface RawEvent {
  userId: string;
  type: EventType;
  timestamp: Date;
  device: DeviceContext;
  network: NetworkContext;
  behavior?: BehaviorData;
  payload: Record<string, any>;
}

export interface RiskScore {
  score: number; // 0 to 100
  level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  factors: string[];
  muleProbability: number;
  ringMembershipProbability: number;
  suggestedAction: 'ALLOW' | 'FLAG' | 'HOLD' | 'BLOCK';
}
