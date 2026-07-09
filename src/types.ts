export interface Plant {
  id: string;
  code: string;
  name: string;
  location: string;
  state: 'RUNNING' | 'MAINTENANCE' | 'CRITICAL_OFFLINE';
  shift: string;
  activeRisksCount: number;
}

export interface ProductionLine {
  id: string;
  name: string;
  description: string;
  status: 'RUNNING' | 'ATTENTION' | 'OFFLINE';
  achievementToday: number;
  averageCycleTime: number;
}

export interface Equipment {
  id: string;
  tag: string; // e.g. P-204
  name: string; // e.g. Reactor Feed Pump
  lineId: string;
  area: string; // Line 2, Utilities, Ammonia Storage etc.
  type: 'PUMP' | 'REACTOR' | 'BOILER' | 'COMPRESSOR' | 'EXCHANGER' | 'AGITATOR' | 'TOWER';
  status: 'HEALTHY' | 'MONITOR' | 'ATTENTION' | 'ELEVATED RISK' | 'OUT OF SERVICE';
  healthScore: number; // 0-100
  lastMaintenance: string;
  measurements: {
    vibration?: number; // mm/s
    vibrationBaseline?: number;
    bearingTemp?: number; // C
    motorCurrent?: number; // A
    suctionPressure?: number; // bar
    dischargePressure?: number; // bar
    temperature?: number; // C
    pressure?: number; // bar
    speed?: number; // RPM
    stemPosition?: number;
    steamPressure?: number;
  };
  details: string;
}

export interface BatchStage {
  name: 'CHARGING' | 'HEATING' | 'REACTION' | 'TRANSFER';
  expectedDuration: number; // minutes
  actualDuration: number;
  deviation: number;
  status: 'COMPLETED' | 'DELAYED' | 'ACTIVE';
}

export interface Batch {
  id: string;
  code: string; // B2407
  productName: string; // Product X, Product Y, Product Z
  lineId: string;
  status: 'COMPLETED' | 'RUNNING' | 'FAILED' | 'REVIEW';
  startTime: string;
  endTime?: string;
  expectedCycleTime: number; // minutes
  actualCycleTime: number;
  deviation: number; // +74
  stages: BatchStage[];
  rawMaterials: {
    materialName: string;
    batchNumber: string;
    supplierName: string;
    moistureContent: number; // %
    quantityUsed: number; // kg
  }[];
  trends: {
    timestamps: string[];
    temperature: number[];
    pressure: number[];
    steamPressure: number[];
    agitatorRPM: number[];
    flowRate: number[];
  };
}

export interface Supplier {
  id: string;
  name: string;
  deliveryReliability: number; // %
  qualityAcceptance: number; // %
  coaVariabilityValue: number; // moisture std dev or deviation factor
  leadTimeDays: number;
  openIssuesCount: number;
}

export interface Material {
  id: string;
  code: string; // RM-14
  name: string;
  stockLevel: number; // kg
  dailyConsumption: number; // kg
  coverageDays: number;
  minBufferDays: number;
  unit: string;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  materialCode: string;
  supplierName: string;
  quantity: number;
  status: 'PENDING' | 'SHIPPED' | 'DELAYED' | 'DELIVERED';
  dueDate: string;
}

export interface PlantEvent {
  id: string;
  timestamp: string; // HH:MM
  category: 'PROCESS' | 'PRODUCTION' | 'EQUIPMENT' | 'MAINTENANCE' | 'SAFETY' | 'QUALITY' | 'SUPPLY CHAIN' | 'HUMAN OBSERVATION' | 'AI DETECTION';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  title: string;
  description: string;
  entityTag?: string;
  entityType?: 'equipment' | 'batch' | 'material' | 'supplier';
  expandedDetails?: string;
}

export interface SafetyObservation {
  id: string;
  timestamp: string;
  type: 'Unsafe Condition' | 'Unsafe Act' | 'Near Miss' | 'Positive Feedback';
  location: string;
  equipmentTag?: string;
  description: string;
  consequence: string;
  reportedBy: string;
  riskRating: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'OPEN' | 'IN PROGRESS' | 'REQUIRES INVESTIGATION' | 'RESOLVED';
  isVoiceTranscribed?: boolean;
  transcription?: string;
}

export interface WorkOrder {
  id: string;
  code: string; // WO-24071
  equipmentTag: string;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'ASSIGNED' | 'IN PROGRESS' | 'WAITING FOR PART' | 'COMPLETED' | 'VERIFIED';
  assignedTo: string;
  createdDate: string;
  resolvedDate?: string;
  confirmedRootCause?: string;
  evidenceText?: string;
  actionTaken?: string;
  partsReplaced?: string[];
  downtimeHours?: number;
  engineerObservation?: string;
}

export interface Document {
  id: string;
  code: string; // SOP-PMP-04
  title: string;
  type: 'SOP' | 'SDS' | 'Equipment Manual' | 'Maintenance Manual' | 'P&ID' | 'Quality Procedure' | 'Safety Procedure' | 'COA';
  revision: string;
  author: string;
  publishDate: string;
  contentSummary: string;
  relatedEntityTag?: string;
  lastUpdated?: string;
}

export interface PlantMemoryEntry {
  id: string;
  entityTag: string; // P-204
  symptom: string;
  operatingCondition: string;
  confirmedRootCause: string;
  actionTaken: string;
  resultFeedback: string;
  verifiedBy: string;
  verifiedDate: string;
  isVerified: boolean; // True for engineer verified, False for AI-inferred
  // Display fields for the UI
  title?: string;
  description?: string;
  category?: string;
  confidence?: number;
  createdDate?: string;
  relatedEntities?: string[];
}

export interface EvidenceCard {
  id: string;
  sourceType: 'PROCESS HISTORIAN' | 'PRODUCTION RECORD' | 'EQUIPMENT TREND' | 'MAINTENANCE EVENT' | 'SAFETY CLUSTER' | 'QUALITY RECORD' | 'INVENTORY RECORD';
  title: string;
  metric: string;
  relevance: 'HIGH' | 'MEDIUM' | 'LOW';
  details: string;
  entityTag?: string;
  entityType?: 'equipment' | 'batch' | 'material' | 'supplier';
}

export interface InvestigationStep {
  name: string;
  status: 'pending' | 'scanning' | 'completed';
}

export interface Investigation {
  id: string;
  timestamp: string;
  query: string;
  status: 'ACTIVE' | 'COMPLETED';
  progress: number;
  executiveSummary: string;
  findings: {
    type: 'FACT' | 'CORRELATION' | 'HYPOTHESIS' | 'RECOMMENDATION';
    title: string;
    details: string;
    evidenceText: string;
    confidence: number;
    sources: string[];
    entityTag?: string;
    entityType?: 'equipment' | 'batch' | 'material' | 'supplier';
  }[];
  evidenceChain: EvidenceCard[];
}

export interface Notification {
  id: string;
  type: 'CRITICAL' | 'ATTENTION' | 'AI_FINDING' | 'ACTION_DUE' | 'INFO';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  entityTag?: string;
  entityPage?: string;
}

export interface ShiftHandover {
  id: string;
  shift: string;
  date: string;
  startTime: string;
  endTime: string;
  production: {
    achieved: number;
    target: number;
    loss: number;
  };
  primaryLoss: {
    line: string;
    downtime: number;
    equipment: string;
    event: string;
    restartTime: string;
  };
  pendingAction: string;
  safetyNotes: string;
  inventoryNotes: string;
  priorities: string[];
  engineerNotes: string;
  status: 'DRAFT' | 'APPROVED' | 'LOCKED';
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  entityType?: string;
  entityId?: string;
}