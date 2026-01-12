
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  groundingUrls?: { title: string; uri: string }[];
}

export interface EngineeringMetrics {
  vulnerabilitiesFound: number;
  linesAnalyzed: number;
  complexityScore: 'Low' | 'Medium' | 'High';
  optimizationPotential: number; // 0-100
}

export interface ChatSession {
  id: string;
  title: string;
  category: 'Security' | 'Architecture' | 'Frontend' | 'Backend' | 'General';
  messages: Message[];
  lastModified: number;
  metrics?: EngineeringMetrics;
  protocolId?: string;
}

export interface AIProtocol {
  id: string;
  title: string;
  desc: string;
  systemInstruction: string;
  iconName: string;
  promptPrefix?: string;
  isEvolved?: boolean; // Flag for features added via Evolution AI
}

export interface EvolvedFeature {
  id: string;
  name: string;
  description: string;
  logic: string;
  active: boolean;
  deployedAt: number;
}

export type UserRole = 'root' | 'admin' | 'data_manager' | 'editor' | 'contributor' | 'viewer' | 'guest';

export interface User {
  name: string;
  email: string;
  picture: string;
  id: string;
  role: UserRole;
  accessKey?: string; 
}

export interface CloudSyncState {
  lastSync: number;
  status: 'online' | 'syncing' | 'offline';
  storageUsed: string;
}
