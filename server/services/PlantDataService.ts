import { v4 as uuidv4 } from 'uuid';

// ==========================================
// TYPES
// ==========================================
export interface Plant {
  id: string; code: string; name: string; location: string;
  state: 'RUNNING' | 'MAINTENANCE' | 'CRITICAL_OFFLINE';
  shift: string; activeRisksCount: number;
}

export interface Equipment {
  id: string; tag: string; name: string; lineId: string; area: string;
  type: string; status: string; healthScore: number;
  lastMaintenance: string; details: string;
  measurements: Record<string, number | undefined>;
}

export interface Batch {
  id: string; code: string; productName: string; lineId: string;
  status: string; startTime: string; endTime?: string;
  expectedCycleTime: number; actualCycleTime: number; deviation: number;
  stages: any[]; rawMaterials: any[]; trends: any;
}

export interface Supplier {
  id: string; name: string; deliveryReliability: number;
  qualityAcceptance: number; coaVariabilityValue: number;
  leadTimeDays: number; openIssuesCount: number;
}

export interface Material {
  id: string; code: string; name: string;
  stockLevel: number; dailyConsumption: number;
  coverageDays: number; minBufferDays: number; unit: string;
}

export interface PurchaseOrder {
  id: string; orderNumber: string; materialCode: string;
  supplierName: string; quantity: number;
  status: string; dueDate: string;
}

export interface PlantEvent {
  id: string; timestamp: string; category: string;
  severity: string; title: string; description: string;
  entityTag?: string; entityType?: string; expandedDetails?: string;
}

export interface SafetyObservation {
  id: string; timestamp: string; type: string; location: string;
  equipmentTag?: string; description: string; consequence: string;
  reportedBy: string; riskRating: string; status: string;
  isVoiceTranscribed?: boolean; transcription?: string;
}

export interface WorkOrder {
  id: string; code: string; equipmentTag: string; title: string;
  description: string; priority: string; status: string;
  assignedTo: string; createdDate: string; resolvedDate?: string;
  confirmedRootCause?: string; actionTaken?: string;
  partsReplaced?: string[]; downtimeHours?: number;
}

export interface Document {
  id: string; code: string; title: string; type: string;
  revision: string; author: string; publishDate: string;
  contentSummary: string; relatedEntityTag?: string; lastUpdated?: string;
}

export interface PlantMemoryEntry {
  id: string; entityTag: string; symptom: string;
  operatingCondition: string; confirmedRootCause: string;
  actionTaken: string; resultFeedback: string; verifiedBy: string;
  verifiedDate: string; isVerified: boolean;
  title?: string; description?: string; category?: string;
  confidence?: number; createdDate?: string;
}

export interface Investigation {
  id: string; timestamp: string; query: string;
  status: string; progress: number; executiveSummary: string;
  findings: any[]; evidenceChain: any[];
}

export interface Notification {
  id: string; type: string; title: string; description: string;
  timestamp: string; isRead: boolean; entityTag?: string; entityPage?: string;
}

export interface ShiftHandover {
  id: string; shift: string; date: string;
  startTime: string; endTime: string;
  production: { achieved: number; target: number; loss: number };
  primaryLoss: { line: string; downtime: number; equipment: string; event: string; restartTime: string };
  pendingAction: string; safetyNotes: string; inventoryNotes: string;
  priorities: string[]; engineerNotes: string;
  status: string; createdBy: string; approvedBy?: string; approvedAt?: string;
}

export interface QualityDeviation {
  id: string; batchCode: string; productName: string;
  parameter: string; deviationValue: string; status: string;
  date: string; supplierName: string; moistureContent: number;
}

export interface MaintenanceEvent {
  id: string; date: string; tag: string; title: string;
  description: string; downtimeHours: number; cost: number; engineer: string;
}

export interface AuditLogEntry {
  id: string; timestamp: string; user: string;
  action: string; details: string; entityType?: string; entityId?: string;
}

// ==========================================
// DEMO CONSTANTS
// ==========================================
const DEMO = {
  B2407_CODE: 'B2407', P204_TAG: 'P-204', RM14_CODE: 'RM-14',
  STEAM_PRESSURE_AFFECTED: 3.2, STEAM_PRESSURE_BASELINE: 4.1,
  B2407_DEVIATION: 74, B2407_HEATING_DEVIATION: 41, B2407_TRANSFER_DEVIATION: 25,
  B2407_EXPECTED_CYCLE: 262, B2407_ACTUAL_CYCLE: 336,
  P204_VIBRATION: 7.2, P204_VIBRATION_BASELINE: 5.8, P204_VIBRATION_PCT: 18,
  RM14_COVERAGE: 2.3, RM14_STOCK: 2300, RM14_CONSUMPTION: 1000,
  SUPPLIER_LEAD_TIME: 6.2, HISTORICAL_SIMILARITY: 87,
  PRIMECHEM_MOISTURE_MULTIPLE: 2.1, PRIMECHEM_DEVIATION_AVG: 13.8, APEX_DEVIATION_AVG: 4.2
};

// ==========================================
// SINGLETON DATA SERVICE
// ==========================================
class PlantDataService {
  private static instance: PlantDataService;
  
  public plant: Plant;
  public equipment: Equipment[];
  public batches: Batch[];
  public suppliers: Supplier[];
  public materials: Material[];
  public purchaseOrders: PurchaseOrder[];
  public events: PlantEvent[];
  public safetyObservations: SafetyObservation[];
  public workOrders: WorkOrder[];
  public documents: Document[];
  public memory: PlantMemoryEntry[];
  public investigations: Investigation[];
  public notifications: Notification[];
  public shiftHandover: ShiftHandover;
  public qualityDeviations: QualityDeviation[];
  public maintenanceEvents: MaintenanceEvent[];
  public auditLog: AuditLogEntry[];

  private constructor() {
    // Initialize with seeded data
    this.plant = {
      id: 'plant-nsc-01', code: 'NSC-01',
      name: 'Nashik Specialty Chemicals Plant',
      location: 'Nashik, Maharashtra, India',
      state: 'RUNNING', shift: 'SHIFT B', activeRisksCount: 5
    };

    this.equipment = [
      { id: 'eq-r201', tag: 'R-201', name: 'Batch Reactor 201', lineId: 'L-2', area: 'Line 2 - Reacting', type: 'REACTOR', status: 'HEALTHY', healthScore: 92, lastMaintenance: '2026-05-14', details: 'Jacketed glass-lined chemical synthesis reactor, 15,000L.', measurements: { temperature: 84.7, pressure: 3.8, speed: 182 } },
      { id: 'eq-r202', tag: 'R-202', name: 'Batch Reactor 202', lineId: 'L-2', area: 'Line 2 - Reacting', type: 'REACTOR', status: 'HEALTHY', healthScore: 91, lastMaintenance: '2026-06-02', details: 'Glass-lined jacketed batch reactor, 15,000L.', measurements: { temperature: 72.3, pressure: 1.2, speed: 120 } },
      { id: 'eq-p201', tag: 'P-201', name: 'Raw Material Feed Pump', lineId: 'L-2', area: 'Line 2 - Feeding', type: 'PUMP', status: 'MONITOR', healthScore: 78, lastMaintenance: '2026-06-25', details: 'Centrifugal dosing feed pump.', measurements: { vibration: 6.2, bearingTemp: 68, motorCurrent: 32.1 } },
      { id: 'eq-p204', tag: 'P-204', name: 'Reactor Feed Pump', lineId: 'L-2', area: 'Line 2 - Feeding', type: 'PUMP', status: 'ATTENTION', healthScore: 72, lastMaintenance: '2026-07-02', details: 'High-pressure feed delivery pump.', measurements: { vibration: DEMO.P204_VIBRATION, vibrationBaseline: DEMO.P204_VIBRATION_BASELINE, bearingTemp: 84, motorCurrent: 48.2, suctionPressure: 1.9, dischargePressure: 4.1 } },
      { id: 'eq-p205', tag: 'P-205', name: 'Product Transfer Pump', lineId: 'L-2', area: 'Line 2 - Transfer', type: 'PUMP', status: 'HEALTHY', healthScore: 89, lastMaintenance: '2026-05-20', details: 'Positive displacement transfer pump.', measurements: { vibration: 4.8, bearingTemp: 61, motorCurrent: 28.4 } },
      { id: 'eq-ag201', tag: 'AG-201', name: 'Reactor Agitator Drive', lineId: 'L-2', area: 'Line 2 - Reacting', type: 'AGITATOR', status: 'HEALTHY', healthScore: 94, lastMaintenance: '2026-04-18', details: 'VFD agitator motor, 45kW.', measurements: { speed: 182, motorCurrent: 55.4 } },
      { id: 'eq-e201', tag: 'E-201', name: 'Condenser Heat Exchanger', lineId: 'L-2', area: 'Line 2 - Utility Exchange', type: 'EXCHANGER', status: 'HEALTHY', healthScore: 90, lastMaintenance: '2026-03-12', details: 'Shell and tube heat exchanger.', measurements: { temperature: 38.6, pressure: 2.1 } },
      { id: 'eq-b101', tag: 'B-101', name: 'Main Utility Steam Boiler', lineId: 'L-2', area: 'Utility Plant', type: 'BOILER', status: 'ATTENTION', healthScore: 76, lastMaintenance: '2026-06-10', details: 'Industrial gas-fired steam boiler, 15 Tonne/hr capacity.', measurements: { steamPressure: DEMO.STEAM_PRESSURE_AFFECTED, pressure: 8.5, temperature: 180 } },
      { id: 'eq-c201', tag: 'C-201', name: 'Utility Air Compressor', lineId: 'L-2', area: 'Utility Plant', type: 'COMPRESSOR', status: 'HEALTHY', healthScore: 88, lastMaintenance: '2026-02-15', details: 'Rotary screw air compressor.', measurements: { dischargePressure: 7.2, temperature: 48.0 } },
      { id: 'eq-ct101', tag: 'CT-101', name: 'Cooling Tower', lineId: 'L-2', area: 'Utility Plant', type: 'TOWER', status: 'HEALTHY', healthScore: 93, lastMaintenance: '2026-05-08', details: 'Induced draft cooling tower.', measurements: { temperature: 28.2, speed: 720 } }
    ];

    this.suppliers = [
      { id: 's-1', name: 'Apex Additives', deliveryReliability: 96.4, qualityAcceptance: 98.2, coaVariabilityValue: 0.08, leadTimeDays: 4.5, openIssuesCount: 0 },
      { id: 's-2', name: 'Western Solvents', deliveryReliability: 92.1, qualityAcceptance: 95.0, coaVariabilityValue: 0.12, leadTimeDays: 5.0, openIssuesCount: 1 },
      { id: 's-3', name: 'PrimeChem Industries', deliveryReliability: 81.3, qualityAcceptance: 88.5, coaVariabilityValue: 0.18, leadTimeDays: 6.2, openIssuesCount: 3 },
      { id: 's-4', name: 'Nova Materials', deliveryReliability: 94.8, qualityAcceptance: 97.4, coaVariabilityValue: 0.09, leadTimeDays: 7.0, openIssuesCount: 0 },
      { id: 's-5', name: 'ChemSource Industries', deliveryReliability: 93.3, qualityAcceptance: 94.1, coaVariabilityValue: 0.11, leadTimeDays: 5.5, openIssuesCount: 1 }
    ];

    this.materials = [
      { id: 'm-1', code: 'RM-14', name: 'Process Additive RM-14', stockLevel: DEMO.RM14_STOCK, dailyConsumption: DEMO.RM14_CONSUMPTION, coverageDays: DEMO.RM14_COVERAGE, minBufferDays: 5.0, unit: 'kg' },
      { id: 'm-2', code: 'OL-08', name: 'Oleamide Pure', stockLevel: 8500, dailyConsumption: 1200, coverageDays: 7.1, minBufferDays: 4.0, unit: 'kg' },
      { id: 'm-3', code: 'IS-02', name: 'Isopar-L Solvent', stockLevel: 22000, dailyConsumption: 3500, coverageDays: 6.3, minBufferDays: 3.5, unit: 'L' },
      { id: 'm-4', code: 'SV-12', name: 'Solvent S-12', stockLevel: 14000, dailyConsumption: 2000, coverageDays: 7.0, minBufferDays: 3.0, unit: 'L' },
      { id: 'm-5', code: 'CT-44', name: 'Catalyst C-4', stockLevel: 890, dailyConsumption: 110, coverageDays: 8.1, minBufferDays: 5.0, unit: 'kg' }
    ];

    this.purchaseOrders = [
      { id: 'po-1', orderNumber: 'PO-2026-8801', materialCode: 'RM-14', supplierName: 'PrimeChem Industries', quantity: 6000, status: 'DELAYED', dueDate: '2026-07-06' },
      { id: 'po-2', orderNumber: 'PO-2026-8802', materialCode: 'OL-08', supplierName: 'Apex Additives', quantity: 8000, status: 'SHIPPED', dueDate: '2026-07-10' },
      { id: 'po-3', orderNumber: 'PO-2026-8803', materialCode: 'IS-02', supplierName: 'Western Solvents', quantity: 20000, status: 'PENDING', dueDate: '2026-07-12' }
    ];

    this.batches = this.generateBatches();

    this.events = this.generatePlantEvents();

    this.safetyObservations = this.generateSafetyObservations();

    this.workOrders = this.generateWorkOrders();

    this.maintenanceEvents = this.generateMaintenanceEvents();

    this.qualityDeviations = this.generateQualityDeviations();

    this.documents = this.generateDocuments();

    this.memory = this.generatePlantMemory();

    this.investigations = [this.createDefaultInvestigation()];

    this.notifications = [
      { id: 'notif-1', type: 'CRITICAL', title: 'RM-14 Production Coverage Critical', description: 'Inventory coverage at 2.3 days, below supplier lead time of 6.2 days.', timestamp: new Date().toISOString(), isRead: false, entityTag: 'RM-14', entityPage: 'supply' },
      { id: 'notif-2', type: 'ATTENTION', title: 'P-204 Vibration Trend Elevated', description: 'Vibration 18% above baseline. 87% similarity to historical bearing failure.', timestamp: new Date(Date.now() - 3600000).toISOString(), isRead: false, entityTag: 'P-204', entityPage: 'equipment' },
      { id: 'notif-3', type: 'AI_FINDING', title: 'Supplier Quality Correlation Detected', description: 'PrimeChem batches show 2.1x higher moisture variability.', timestamp: new Date(Date.now() - 7200000).toISOString(), isRead: false, entityPage: 'quality' },
      { id: 'notif-4', type: 'ACTION_DUE', title: 'Safety Action SA-204 Overdue', description: 'Safety observation requires investigation. 2 days overdue.', timestamp: new Date(Date.now() - 86400000).toISOString(), isRead: false, entityPage: 'safety' },
      { id: 'notif-5', type: 'INFO', title: 'Shift B Handover Pending', description: 'Shift B handover report requires review and approval.', timestamp: new Date(Date.now() - 1800000).toISOString(), isRead: true, entityPage: 'timeline' },
      { id: 'notif-6', type: 'ATTENTION', title: 'Steam Pressure Below Baseline', description: 'B-101 steam header measured at 3.2 bar vs 4.1 bar target.', timestamp: new Date(Date.now() - 5400000).toISOString(), isRead: false, entityTag: 'B-101', entityPage: 'equipment' }
    ];

    this.shiftHandover = {
      id: 'handover-1', shift: 'SHIFT B', date: new Date().toISOString().split('T')[0],
      startTime: '14:00', endTime: '22:00',
      production: { achieved: 182, target: 200, loss: 18 },
      primaryLoss: { line: 'Line 2', downtime: 47, equipment: 'P-204', event: 'High vibration alarm at 18:42', restartTime: '19:36' },
      pendingAction: 'Bearing inspection', safetyNotes: 'Oil leakage near P-204 reported. Status: Open.',
      inventoryNotes: 'RM-14: 1.8 days coverage',
      priorities: ['Monitor P-204 vibration', 'Inspect drive-end bearing', 'Confirm RM-14 delivery', 'Close oil-leak safety observation'],
      engineerNotes: '', status: 'DRAFT', createdBy: 'Vikram Patel'
    };

    this.auditLog = [
      { id: 'audit-1', timestamp: new Date().toISOString(), user: 'System', action: 'AI Recommendation Generated', details: 'Investigation INV-2041', entityType: 'Investigation', entityId: 'inv-l2-production-loss' },
      { id: 'audit-2', timestamp: new Date(Date.now() - 3600000).toISOString(), user: 'Rahul Sharma', action: 'Work Order Updated', details: 'WO-24071 status changed to IN PROGRESS', entityType: 'WorkOrder', entityId: 'wo-24071' },
      { id: 'audit-3', timestamp: new Date(Date.now() - 7200000).toISOString(), user: 'Amit Patil', action: 'Safety Observation Created', details: 'SO-24018 created for Line 2 Pump Area', entityType: 'SafetyObservation', entityId: 'safety-l2-leak-0' }
    ];
  }

  // ==========================================
  // GENERATORS
  // ==========================================
  private generateBatches(): Batch[] {
    const list: Batch[] = [];
    const startDay = new Date('2026-06-08T08:00:00Z');
    for (let i = 0; i < 50; i++) {
      const isB2407 = i === 49;
      const batchCode = `B${2358 + i}`;
      const productType = i % 3 === 0 ? 'Product X' : (i % 3 === 1 ? 'Product Y' : 'Product Z');
      const expected = productType === 'Product X' ? 262 : (productType === 'Product Y' ? 200 : 340);
      let actual = expected;
      let dev = 0;
      if (isB2407) { actual = expected + DEMO.B2407_DEVIATION; dev = DEMO.B2407_DEVIATION; }
      const bStartTime = new Date(startDay.getTime() + i * 14 * 60 * 60 * 1000);
      const bEndTime = new Date(bStartTime.getTime() + actual * 60 * 1000);
      const stages = [
        { name: 'CHARGING', expectedDuration: Math.floor(expected * 0.12), actualDuration: isB2407 ? 32 : Math.floor(expected * 0.12), deviation: 0, status: 'COMPLETED' },
        { name: 'HEATING', expectedDuration: Math.floor(expected * 0.32), actualDuration: isB2407 ? 125 : Math.floor(expected * 0.32), deviation: isB2407 ? DEMO.B2407_HEATING_DEVIATION : 0, status: 'COMPLETED' },
        { name: 'REACTION', expectedDuration: Math.floor(expected * 0.35), actualDuration: isB2407 ? 100 : Math.floor(expected * 0.35), deviation: isB2407 ? 8 : 0, status: 'COMPLETED' },
        { name: 'TRANSFER', expectedDuration: Math.floor(expected * 0.21), actualDuration: isB2407 ? 59 : Math.floor(expected * 0.21), deviation: isB2407 ? DEMO.B2407_TRANSFER_DEVIATION : 0, status: 'COMPLETED' }
      ];
      const supplierX = i % 2 === 0 ? 'PrimeChem Industries' : 'Apex Additives';
      const moistureVal = supplierX === 'PrimeChem Industries' ? 0.38 + (isB2407 ? 0.08 : (Math.random() - 0.5) * 0.1) : 0.18 + (Math.random() - 0.5) * 0.05;
      const rawMaterials = [
        { materialName: 'RM-14', batchNumber: `RM14-B${120 + i}`, supplierName: supplierX, moistureContent: parseFloat(moistureVal.toFixed(3)), quantityUsed: 1000 },
        { materialName: 'Oleamide', batchNumber: `OL-A-${240 + i}`, supplierName: 'Western Solvents', moistureContent: 0.12, quantityUsed: 1200 },
        { materialName: 'Isopar-L', batchNumber: `IS-L-${540 + i}`, supplierName: 'Western Solvents', moistureContent: 0.03, quantityUsed: 3500 }
      ];
      const timestamps: string[] = [];
      const temperature: number[] = [];
      const steamPressure: number[] = [];
      const agitatorRPM: number[] = [];
      const flowRate: number[] = [];
      const pressure: number[] = [];
      for (let t = 0; t <= 20; t++) {
        const minOffset = Math.round(t * actual / 20);
        timestamps.push(new Date(bStartTime.getTime() + minOffset * 60 * 1000).toISOString().substring(11, 16));
        let temp = 25;
        if (t <= 4) temp = 25 + t * 2;
        else if (t <= 12) temp = 33 + ((t - 4) / 8) * 52;
        else if (t <= 17) temp = 85 + (Math.random() - 0.5) * 1.0;
        else temp = 85 - (t - 17) * 10;
        temperature.push(parseFloat(temp.toFixed(1)));
        let steam = 4.1;
        if (t > 4 && t <= 12) steam = isB2407 ? DEMO.STEAM_PRESSURE_AFFECTED : 4.1;
        steamPressure.push(parseFloat((steam + (Math.random() - 0.5) * 0.1).toFixed(1)));
        agitatorRPM.push(t > 2 && t <= 17 ? Math.round(180 + Math.sin(t) * 5) : 0);
        flowRate.push(t >= 2 && t <= 5 ? (isB2407 && t === 5 ? 27 : 35) : (t >= 18 ? 45 : 0));
        pressure.push(t >= 10 && t <= 17 ? parseFloat((3.5 + Math.sin(t * 2) * 0.3).toFixed(1)) : 1.0);
      }
      list.push({
        id: `b-rec-${1000 + i}`, code: batchCode, productName: productType, lineId: 'L-2',
        status: isB2407 ? 'REVIEW' : 'COMPLETED',
        startTime: bStartTime.toISOString(), endTime: bEndTime.toISOString(),
        expectedCycleTime: expected, actualCycleTime: actual, deviation: dev,
        stages, rawMaterials,
        trends: { timestamps, temperature, pressure, steamPressure, agitatorRPM, flowRate }
      });
    }
    return list;
  }

  private generatePlantEvents(): PlantEvent[] {
    const list: PlantEvent[] = [
      { id: 'ev-b-start', timestamp: '08:21', category: 'PRODUCTION', severity: 'INFO', title: 'Line 2 Production Start', description: 'Batch B2407 initial feedstock loading initialized.', entityTag: 'B2407', entityType: 'batch' },
      { id: 'ev-b-heating', timestamp: '08:42', category: 'PRODUCTION', severity: 'INFO', title: 'Batch B2407 Heating Stage Started', description: 'Vessel jacket steam injection valve open.', entityTag: 'B2407' },
      { id: 'ev-steam-drop', timestamp: '09:07', category: 'PROCESS', severity: 'WARNING', title: 'Boiler Steam Pressure Below Baseline', description: `Steam header pressure at ${DEMO.STEAM_PRESSURE_AFFECTED} bar (baseline: ${DEMO.STEAM_PRESSURE_BASELINE} bar).`, entityTag: 'B-101', entityType: 'equipment', expandedDetails: 'Multiple heating valves open on Line 3. Boiler B-101 fired at max rate.' },
      { id: 'ev-heat-dev', timestamp: '09:18', category: 'AI DETECTION', severity: 'WARNING', title: 'R-201 Heating Rate Deviation', description: 'Heating rate at 0.48°C/min (normal: 0.72°C/min).', entityTag: 'R-201', entityType: 'equipment' },
      { id: 'ev-p204-vib', timestamp: '09:42', category: 'EQUIPMENT', severity: 'WARNING', title: 'P-204 Vibration Alert', description: `Vibration at ${DEMO.P204_VIBRATION} mm/s (baseline: ${DEMO.P204_VIBRATION_BASELINE} mm/s).`, entityTag: 'P-204', entityType: 'equipment' },
      { id: 'ev-wo-create', timestamp: '10:05', category: 'MAINTENANCE', severity: 'INFO', title: 'Work Order WO-24071 Created', description: 'P-204 high-vibration diagnostic assigned.', entityTag: 'WO-24071' },
      { id: 'ev-p204-bearing', timestamp: '11:14', category: 'AI DETECTION', severity: 'CRITICAL', title: 'P-204 Bearing Warning', description: 'Casing temp matches historical profile before Aug 2025 bearing failure.', entityTag: 'P-204' },
      { id: 'ev-b-cycle', timestamp: '13:18', category: 'PRODUCTION', severity: 'WARNING', title: 'Batch Cycle Deviation', description: 'B2407 exceeds 45 min delay.', entityTag: 'B2407' },
      { id: 'ev-safety-leak', timestamp: '14:32', category: 'SAFETY', severity: 'WARNING', title: 'Safety Observation Reported', description: 'Oil leakage near Line 2 pump base.', entityTag: 'P-204' },
      { id: 'ev-sc-delay', timestamp: '16:20', category: 'SUPPLY CHAIN', severity: 'CRITICAL', title: 'RM-14 Logistics Alert', description: 'PO-2026-8801 delayed. Stock at 2.3 days.', entityTag: 'RM-14', entityType: 'material' },
      { id: 'ev-brain-warn', timestamp: '18:42', category: 'AI DETECTION', severity: 'CRITICAL', title: 'Operational Continuity Alert', description: 'Multifactor risk detected on Line 2.', entityTag: 'L-2' }
    ];
    // Fill to 100 events
    const cats = ['PROCESS', 'MAINTENANCE', 'PRODUCTION', 'QUALITY', 'SAFETY'];
    const sevs = ['INFO', 'WARNING'];
    for (let e = 12; e <= 100; e++) {
      const hour = String(10 + (e % 12)).padStart(2, '0');
      const min = String((e * 7) % 60).padStart(2, '0');
      list.push({
        id: `ev-gen-${e}`, timestamp: `${hour}:${min}`,
        category: cats[e % cats.length], severity: sevs[e % sevs.length],
        title: `${cats[e % cats.length]} Event #${e}`,
        description: `Standard operations log entry for NSC-01.`
      });
    }
    return list;
  }

  private generateSafetyObservations(): SafetyObservation[] {
    const list: SafetyObservation[] = [];
    const dates = [
      '2026-07-06T14:22:00Z', '2026-07-05T09:12:00Z', '2026-07-03T11:45:00Z',
      '2026-07-01T16:30:00Z', '2026-06-29T10:15:00Z', '2026-06-27T08:05:00Z',
      '2026-06-24T15:20:00Z', '2026-06-22T13:40:00Z'
    ];
    for (let j = 0; j < 8; j++) {
      const isP204 = j % 3 === 0;
      list.push({
        id: `safety-l2-leak-${j}`, timestamp: dates[j], type: 'Unsafe Condition',
        location: 'Line 2 Pump Area',
        equipmentTag: isP204 ? 'P-204' : (j % 2 === 0 ? 'P-201' : 'P-205'),
        description: `Minor lube oil leakage near ${isP204 ? 'P-204' : 'pump'} couplings. Floor slippery.`,
        consequence: 'Operator slip hazard / bearing starvation risk',
        reportedBy: j % 2 === 0 ? 'Rahul Sharma' : 'Vikram Patel',
        riskRating: 'MEDIUM', status: j < 2 ? 'REQUIRES INVESTIGATION' : 'RESOLVED',
        isVoiceTranscribed: j === 0,
        transcription: j === 0 ? 'P-204 ke paas seal se oil leak ho raha hai aur floor slippery hai.' : undefined
      });
    }
    const types = ['Unsafe Condition', 'Unsafe Act', 'Near Miss', 'Positive Feedback'];
    const locations = ['Line 1 Solvent Room', 'Line 2 Pump Area', 'Line 3 Packing Floor', 'Utility Boiler Block', 'Warehouse A'];
    for (let k = 0; k < 32; k++) {
      list.push({
        id: `safety-gen-${k}`, timestamp: new Date(Date.now() - (k + 4) * 24 * 60 * 60 * 1000).toISOString(),
        type: types[k % 4], location: locations[k % locations.length],
        description: `Routine ${types[k % 4].toLowerCase()} observed in ${locations[k % locations.length]}.`,
        consequence: k % 4 === 2 ? 'Potential minor injury' : 'None major', reportedBy: 'EHS Inspector',
        riskRating: k % 5 === 0 ? 'HIGH' : (k % 2 === 0 ? 'MEDIUM' : 'LOW'),
        status: k < 5 ? 'OPEN' : 'RESOLVED'
      });
    }
    return list;
  }

  private generateWorkOrders(): WorkOrder[] {
    const list: WorkOrder[] = [
      { id: 'wo-24071', code: 'WO-24071', equipmentTag: 'P-204', title: 'Vibration & Bearing Temp Investigation', description: 'P-204 vibration at 7.2 mm/s (18% above baseline). Bearing temp 84°C.', priority: 'HIGH', status: 'IN PROGRESS', assignedTo: 'Arjun Mehta', createdDate: '2026-07-07T10:05:00Z' }
    ];
    const issues = [
      { title: 'Pump basebolt tightening', desc: 'Base bolt loosening causing vibration.', tag: 'P-201' },
      { title: 'Strainer cleaning', desc: 'Suction strainer clogged.', tag: 'P-204' },
      { title: 'Mechanical seal replacement', desc: 'Seal leakage flagged.', tag: 'P-205' },
      { title: 'Agitator drive lubrication', desc: 'VFD bearing greasing required.', tag: 'AG-201' },
      { title: 'Boiler safety valve testing', desc: 'Annual calibration.', tag: 'B-101' },
      { title: 'Exchanger backflushing', desc: 'Reduced heat exchange efficiency.', tag: 'E-201' }
    ];
    for (let w = 1; w < 20; w++) {
      const issue = issues[w % issues.length];
      const daysAgo = w * 2;
      const woDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
      list.push({
        id: `wo-gen-${w}`, code: `WO-240${71 - w}`, equipmentTag: issue.tag,
        title: issue.title, description: issue.desc,
        priority: w % 4 === 0 ? 'HIGH' : 'MEDIUM',
        status: w < 3 ? 'OPEN' : 'VERIFIED',
        assignedTo: w % 2 === 0 ? 'Suresh Kumar' : 'Arjun Mehta',
        createdDate: woDate,
        resolvedDate: w >= 3 ? new Date(new Date(woDate).getTime() + 6 * 60 * 60 * 1000).toISOString() : undefined,
        confirmedRootCause: w >= 3 ? 'Standard wear and tear' : undefined,
        actionTaken: w >= 3 ? 'Task completed per specifications.' : undefined,
        partsReplaced: w % 3 === 0 ? ['Gaskets', 'Lubricants'] : []
      });
    }
    return list;
  }

  private generateMaintenanceEvents(): MaintenanceEvent[] {
    const list: MaintenanceEvent[] = [
      { id: 'maint-p204-1', date: '2025-08-14', tag: 'P-204', title: 'Drive-End Bearing Failure', description: 'Bearing seized due to lubrication failure.', downtimeHours: 18.5, cost: 450000, engineer: 'Arjun Mehta' },
      { id: 'maint-st14-1', date: '2026-05-18', tag: 'ST-14', title: 'Steam Trap ST-14 Replacement', description: 'Steam trap locked open, steam bypassing.', downtimeHours: 1.0, cost: 25000, engineer: 'Suresh Kumar' }
    ];
    const tags = ['P-201', 'P-205', 'R-201', 'E-201', 'AG-201', 'B-101', 'C-201'];
    for (let idx = 3; idx <= 20; idx++) {
      list.push({
        id: `maint-gen-${idx}`, date: new Date(Date.now() - idx * 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        tag: tags[idx % tags.length], title: 'Scheduled Lubrication & Inspection',
        description: 'Standard preventive maintenance completed.', downtimeHours: 2.5, cost: 15000, engineer: 'Arjun Mehta'
      });
    }
    return list;
  }

  private generateQualityDeviations(): QualityDeviation[] {
    const list: QualityDeviation[] = [
      { id: 'q-dev-1', batchCode: 'B2407', productName: 'Product X', parameter: 'Concentration Deviation', deviationValue: '13.8%', status: 'UNDER_REVIEW', date: '2026-07-08', supplierName: 'PrimeChem Industries', moistureContent: 0.46 }
    ];
    for (let q = 2; q <= 15; q++) {
      const isPrime = q % 3 === 0;
      list.push({
        id: `q-dev-${q}`, batchCode: `B${2407 - q}`, productName: q % 2 === 0 ? 'Product X' : 'Product Y',
        parameter: 'Impurity Level', deviationValue: isPrime ? '11.8%' : '4.2%',
        status: 'RESOLVED', date: new Date(Date.now() - q * 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        supplierName: isPrime ? 'PrimeChem Industries' : 'Apex Additives',
        moistureContent: isPrime ? 0.38 : 0.15
      });
    }
    return list;
  }

  private generateDocuments(): Document[] {
    const list: Document[] = [
      { id: 'doc-sop-p204', code: 'SOP-PMP-04', title: 'SOP: Feed Pump Startup and Stop Sequence', type: 'SOP', revision: '3', author: 'EHS Committee', publishDate: '2025-03-24', contentSummary: 'Standard instructions for starting feed pumps P-201 to P-205.', relatedEntityTag: 'P-204', lastUpdated: '2025-03-24' }
    ];
    const codes = ['SOP-PMP', 'SOP-RCT', 'SDS-MAT', 'MAN-EQ', 'PID-L2', 'SOP-SAF', 'SOP-QLT', 'COA-PRM'];
    const types = ['SOP', 'SOP', 'SDS', 'Equipment Manual', 'P&ID', 'Safety Procedure', 'Quality Procedure', 'COA'];
    for (let d = 1; d <= 48; d++) {
      const pubDate = new Date(Date.now() - d * 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      list.push({
        id: `doc-gen-${d}`, code: `${codes[d % codes.length]}-${String(d).padStart(2, '0')}`,
        title: `${types[d % types.length]} - NSC Plant Block ${d}`, type: types[d % types.length],
        revision: '1', author: 'Operations Quality Dept', publishDate: pubDate,
        contentSummary: `Document details for operations block ${d}.`, lastUpdated: pubDate
      });
    }
    return list;
  }

  private generatePlantMemory(): PlantMemoryEntry[] {
    const list: PlantMemoryEntry[] = [
      { id: 'mem-1', entityTag: 'ST-14', symptom: 'Low steam header pressure', operatingCondition: 'High demand from Line 3', confirmedRootCause: 'Steam trap ST-14 locked open.', actionTaken: 'Replaced ST-14 internals; added strainer.', resultFeedback: 'Steam pressure stabilized.', verifiedBy: 'Suresh Kumar', verifiedDate: '2026-05-19', isVerified: true, title: 'ST-14 Steam Trap Failure', description: 'Steam trap locked open causing condensate bypass.', category: 'EQUIPMENT', confidence: 100, createdDate: '2026-05-19' },
      { id: 'mem-2', entityTag: 'P-204', symptom: 'Elevated vibration and suction drop', operatingCondition: 'RM-14 dosing > 40 L/min', confirmedRootCause: 'Suction strainer blockage from additive crystallization.', actionTaken: 'Flushed manifold and cleaned strainer.', resultFeedback: 'Vibration back below 5.8 mm/s baseline.', verifiedBy: 'Arjun Mehta', verifiedDate: '2026-03-29', isVerified: true, title: 'P-204 Strainer Blockage', description: 'Crystallization blocked suction strainer.', category: 'EQUIPMENT', confidence: 100, createdDate: '2026-03-29' }
    ];
    const tags = ['P-201', 'P-205', 'R-201', 'R-202', 'B-101', 'E-201', 'AG-201', 'C-201', 'RM-14'];
    const causes = ['Loose coupling bolts', 'Gasket blowout', 'Scale build-up in boiler tubes', 'Thermal bypass valve malfunction', 'VFD harmonics interference'];
    for (let m = 3; m <= 20; m++) {
      const tag = tags[m % tags.length];
      const isVerified = m % 3 !== 0;
      const createdDate = new Date(Date.now() - m * 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      list.push({
        id: `mem-gen-${m}`, entityTag: tag, symptom: `Performance issue on ${tag}`, operatingCondition: 'Summer loads',
        confirmedRootCause: causes[m % causes.length], actionTaken: 'Repaired and tightened.',
        resultFeedback: 'Returned to standard margins.', verifiedBy: m % 2 === 0 ? 'Arjun Mehta' : 'Suresh Kumar',
        verifiedDate: createdDate, isVerified,
        title: `${tag} - ${causes[m % causes.length]}`, description: `${causes[m % causes.length]} resolved on ${tag}.`,
        category: isVerified ? 'EQUIPMENT' : 'PROCESS', confidence: isVerified ? 95 : 72, createdDate
      });
    }
    return list;
  }

  private createDefaultInvestigation(): Investigation {
    return {
      id: 'inv-l2-production-loss', timestamp: '2026-07-08T18:10:00Z',
      query: 'Why was production lower yesterday?', status: 'COMPLETED', progress: 100,
      executiveSummary: `Production was 11.7% below the 30-day average. Batch B2407 exceeded cycle time by 74 minutes (heating: +41 min, transfer: +25 min). Steam pressure at ${DEMO.STEAM_PRESSURE_AFFECTED} bar (baseline ${DEMO.STEAM_PRESSURE_BASELINE}) and P-204 vibration +${DEMO.P204_VIBRATION_PCT}% are key contributors.`,
      findings: [
        { type: 'FACT', title: 'Batch B2407 Delay', details: 'Heating cycle 125 min vs 84 min expected.', evidenceText: 'Batch log confirms 41 min delay.', confidence: 100, sources: ['Batch Log'], entityTag: 'B2407', entityType: 'batch' },
        { type: 'FACT', title: 'Low Steam Pressure', details: '3.2 bar vs 4.1 bar baseline during heating.', evidenceText: 'SCADA utility records.', confidence: 100, sources: ['B-101 Historian'], entityTag: 'B-101', entityType: 'equipment' },
        { type: 'CORRELATION', title: 'Steam vs Heating Delay', details: 'Low steam pressure directly matched extended ramp rate.', evidenceText: 'R-201 temp ramp dropped to 0.48°C/min.', confidence: 91, sources: ['Correlation Engine'], entityTag: 'R-201' },
        { type: 'HYPOTHESIS', title: 'ST-14 Malfunction', details: 'Steam pressure drop pattern matches May 18 ST-14 failure.', evidenceText: '88% wave-signature match.', confidence: 78, sources: ['Plant Memory'], entityTag: 'ST-14', entityType: 'equipment' },
        { type: 'HYPOTHESIS', title: 'P-204 Bearing Degradation', details: 'Vibration pattern 87% similar to Aug 2025 bearing seizure.', evidenceText: 'Accelerated vibration peak matching roller bearing friction.', confidence: 87, sources: ['Vibration Analyzer'], entityTag: 'P-204', entityType: 'equipment' },
        { type: 'CORRELATION', title: 'PrimeChem Moisture vs Quality', details: 'PrimeChem batches show 2.1x higher moisture variation.', evidenceText: '13.8% avg deviation vs 4.2% for Apex.', confidence: 84, sources: ['COA Logs'] },
        { type: 'RECOMMENDATION', title: 'Priority Field Inspections', details: '1. Inspect ST-14. 2. Inspect P-204 bearing. 3. Compare Apex vs PrimeChem materials. 4. Escalate RM-14 PO.', evidenceText: 'Combined operational logic.', confidence: 95, sources: ['Decision Matrix'] }
      ],
      evidenceChain: [
        { id: 'evc-1', sourceType: 'PROCESS HISTORIAN', title: 'Steam Header Pressure Drop', metric: '3.2 bar (baseline 4.1 bar)', relevance: 'HIGH', details: 'Depressed pressure during heating.', entityTag: 'B-101', entityType: 'equipment' },
        { id: 'evc-2', sourceType: 'PRODUCTION RECORD', title: 'Batch B2407 Delay', metric: '+74 min cycle', relevance: 'HIGH', details: 'Extended heating/transfer.', entityTag: 'B2407', entityType: 'batch' },
        { id: 'evc-3', sourceType: 'EQUIPMENT TREND', title: 'P-204 Vibration', metric: `7.2 mm/s vs 5.8 baseline`, relevance: 'HIGH', details: '18% increase over 7 days.', entityTag: 'P-204', entityType: 'equipment' },
        { id: 'evc-4', sourceType: 'MAINTENANCE EVENT', title: 'Historical Bearing Failure', metric: '87% similarity', relevance: 'HIGH', details: 'Matches prior failure signature.', entityTag: 'P-204' },
        { id: 'evc-5', sourceType: 'SAFETY CLUSTER', title: 'Pump Area Leakages', metric: '8 observations', relevance: 'MEDIUM', details: 'Post-maintenance lubrication spills.', entityTag: 'P-204' },
        { id: 'evc-6', sourceType: 'QUALITY RECORD', title: 'PrimeChem Moisture', metric: '2.1x Apex variability', relevance: 'HIGH', details: 'Correlates with Product X deviation.' },
        { id: 'evc-7', sourceType: 'INVENTORY RECORD', title: 'RM-14 Supply', metric: '2.3 days coverage', relevance: 'HIGH', details: 'PO-2026-8801 delayed.', entityTag: 'RM-14', entityType: 'material' }
      ]
    };
  }

  // ==========================================
  // PUBLIC METHODS
  // ==========================================
  public static getInstance(): PlantDataService {
    if (!PlantDataService.instance) {
      PlantDataService.instance = new PlantDataService();
    }
    return PlantDataService.instance;
  }

  public getSummary() {
    return {
      plant: this.plant,
      productionAchievement: 88.3,
      activeRisks: this.plant.activeRisksCount,
      currentShift: this.plant.shift,
      lastSync: new Date().toISOString(),
      dataStatus: 'LIVE',
      equipmentStatus: {
        total: this.equipment.length,
        attention: this.equipment.filter(e => e.status === 'ATTENTION').length,
        healthy: this.equipment.filter(e => e.status === 'HEALTHY').length,
        monitor: this.equipment.filter(e => e.status === 'MONITOR').length
      }
    };
  }

  public addSafetyObservation(obs: any): SafetyObservation {
    const newObs: SafetyObservation = {
      ...obs, id: `safety-${uuidv4()}`, timestamp: new Date().toISOString(), status: 'REQUIRES INVESTIGATION'
    };
    this.safetyObservations = [newObs, ...this.safetyObservations];
    this.events = [{
      id: `ev-safety-${Date.now()}`, timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }).substring(0, 5),
      category: 'SAFETY', severity: newObs.riskRating === 'HIGH' ? 'CRITICAL' : 'WARNING',
      title: `EHS: ${newObs.type}`, description: newObs.description, entityTag: newObs.equipmentTag
    }, ...this.events];
    this.auditLog.unshift({ id: `audit-${Date.now()}`, timestamp: new Date().toISOString(), user: obs.reportedBy || 'Operator', action: 'Safety Observation Created', details: `SO-${newObs.id}`, entityType: 'SafetyObservation', entityId: newObs.id });
    return newObs;
  }

  public updateWorkOrder(id: string, status: string, updates?: any): WorkOrder | null {
    const index = this.workOrders.findIndex(wo => wo.id === id);
    if (index === -1) return null;
    this.workOrders[index] = { ...this.workOrders[index], status, ...updates };
    if (status === 'VERIFIED') this.workOrders[index].resolvedDate = new Date().toISOString();
    this.auditLog.unshift({ id: `audit-${Date.now()}`, timestamp: new Date().toISOString(), user: 'System', action: 'Work Order Updated', details: `${this.workOrders[index].code} status -> ${status}`, entityType: 'WorkOrder', entityId: id });
    if (status === 'VERIFIED' && updates?.confirmedRootCause) {
      this.addMemoryEntry({
        entityTag: this.workOrders[index].equipmentTag, symptom: this.workOrders[index].title,
        operatingCondition: 'Process operations', confirmedRootCause: updates.confirmedRootCause,
        actionTaken: updates.actionTaken || 'Completed.', resultFeedback: 'Restored to baseline.',
        verifiedBy: this.workOrders[index].assignedTo, isVerified: true
      });
    }
    return this.workOrders[index];
  }

  public addMemoryEntry(entry: any): PlantMemoryEntry {
    const newMem: PlantMemoryEntry = {
      ...entry, id: `mem-${uuidv4()}`, verifiedDate: new Date().toISOString().split('T')[0],
      title: entry.title || entry.symptom, description: entry.description || entry.confirmedRootCause,
      category: entry.category || 'EQUIPMENT', confidence: entry.confidence || 90,
      createdDate: new Date().toISOString().split('T')[0]
    };
    this.memory = [newMem, ...this.memory];
    return newMem;
  }

  public addInvestigation(query: string): Investigation {
    const q = query.toLowerCase();
    let isP204 = q.includes('p-204') || q.includes('pump');
    let isQualityX = q.includes('quality') || q.includes('product x');
    
    let summary = this.investigations[0].executiveSummary;
    let findings = this.investigations[0].findings;
    let evidence = this.investigations[0].evidenceChain;

    if (isP204) {
      const p204 = this.equipment.find(e => e.id === 'eq-p204');
      const vib = p204?.measurements?.vibration || DEMO.P204_VIBRATION;
      summary = `P-204 Reactor Feed Pump vibration at ${vib} mm/s (${DEMO.P204_VIBRATION_PCT}% above baseline). Drive-end bearing critical. 87% similarity to Aug 2025 failure.`;
      findings = [
        { type: 'FACT', title: 'Vibration Spike', details: `Vibration ${vib} mm/s, exceeding limits.`, evidenceText: 'Continuous sensor trend confirms.', confidence: 100, sources: ['P-204 Accelerometer'], entityTag: 'P-204', entityType: 'equipment' },
        { type: 'HYPOTHESIS', title: 'Bearing Cage Wear', details: '87% pattern match with 2025 bearing seizure.', evidenceText: 'Frequency spectra match friction degradation.', confidence: 87, sources: ['AI Diagnostic'], entityTag: 'P-204', entityType: 'equipment' }
      ];
      evidence = [
        { id: `ev-${Date.now()}-1`, sourceType: 'EQUIPMENT TREND', title: 'P-204 Vibration', metric: `${vib} mm/s`, relevance: 'HIGH', details: '7-day continuous elevation.', entityTag: 'P-204', entityType: 'equipment' },
        { id: `ev-${Date.now()}-2`, sourceType: 'MAINTENANCE EVENT', title: 'Aug 2025 Bearing Failure', metric: '87% similarity', relevance: 'HIGH', details: 'Lubrication depletion failure.', entityTag: 'P-204' }
      ];
    } else if (isQualityX) {
      summary = `Product X concentration deviation correlates with PrimeChem Industries raw material. 2.1x higher moisture variance, 13.8% avg deviation versus 4.2% for Apex.`;
      findings = [
        { type: 'CORRELATION', title: 'PrimeChem Moisture vs Deviation', details: 'PrimeChem correlates with 13.8% avg deviation.', evidenceText: 'COA moisture spikes match stability issues.', confidence: 84, sources: ['Batch Records', 'COA Logs'] }
      ];
      evidence = [
        { id: `ev-${Date.now()}-3`, sourceType: 'QUALITY RECORD', title: 'PrimeChem Deviation', metric: 'Avg 13.8%', relevance: 'HIGH', details: 'Apex avg remains at 4.2%.' }
      ];
    }

    const inv: Investigation = {
      id: `inv-${uuidv4()}`, timestamp: new Date().toISOString(), query,
      status: 'COMPLETED', progress: 100, executiveSummary: summary, findings, evidenceChain: evidence
    };
    this.investigations = [inv, ...this.investigations];
    this.auditLog.unshift({ id: `audit-${Date.now()}`, timestamp: new Date().toISOString(), user: 'System', action: 'Investigation Created', details: `Query: ${query}`, entityType: 'Investigation', entityId: inv.id });
    return inv;
  }

  public acknowledgeNotification(id: string): void {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) notif.isRead = true;
  }

  public updateShiftHandover(updates: any): ShiftHandover {
    this.shiftHandover = { ...this.shiftHandover, ...updates };
    return this.shiftHandover;
  }

  public approveShiftHandover(approvedBy: string): ShiftHandover {
    this.shiftHandover = { ...this.shiftHandover, status: 'APPROVED', approvedBy, approvedAt: new Date().toISOString() };
    this.auditLog.unshift({ id: `audit-${Date.now()}`, timestamp: new Date().toISOString(), user: approvedBy, action: 'Shift Handover Approved', details: `Handover for ${this.shiftHandover.shift} approved.`, entityType: 'ShiftHandover', entityId: this.shiftHandover.id });
    return this.shiftHandover;
  }

  public getInvestigationEngine(query: string): any {
    // Pattern-based investigation engine (no LLM calls)
    const findings: any[] = [];
    const evidence: any[] = [];
    const q = query.toLowerCase();
    
    // Pattern 1: Production/Line 2 query
    if (q.includes('production') || q.includes('line 2') || q.includes('lower') || q.includes('yesterday')) {
      return this.investigations[0];
    }
    
    // Pattern 2: Equipment specific
    if (q.includes('p-204') || q.includes('pump') || q.includes('vibration')) {
      return this.addInvestigation(query);
    }
    
    // Pattern 3: Safety
    if (q.includes('safety') || q.includes('incident') || q.includes('oil') || q.includes('leak')) {
      const pumpLeaks = this.safetyObservations.filter(o => o.description.toLowerCase().includes('leak')).length;
      findings.push(
        { type: 'FACT', title: 'Safety Observations Found', details: `${pumpLeaks} pump-area leak observations in database.`, evidenceText: '8 observations in Line 2 Pump Area, 6 seal-related.', confidence: 100, sources: ['Safety Logs'] },
        { type: 'CORRELATION', title: 'Maintenance Temporal Cluster', details: '5 leak observations within 14 days of maintenance.', evidenceText: 'Temporal pattern suggests quality review needed.', confidence: 72, sources: ['Maintenance Schedule'] },
        { type: 'HYPOTHESIS', title: 'Maintenance Quality Pattern', details: 'Seal leakage may indicate systemic issue.', evidenceText: 'Clustered post-maintenance intervals.', confidence: 72, sources: ['AI Pattern Detection'] },
        { type: 'RECOMMENDATION', title: 'Review Seal Installation Procedures', details: 'Examine post-maintenance seal procedures and training.', evidenceText: 'Pattern requires investigation by leadership.', confidence: 85, sources: ['Decision Matrix'] }
      );
      evidence.push(
        { id: `ev-safety-${Date.now()}`, sourceType: 'SAFETY CLUSTER', title: 'Line 2 Leak Cluster', metric: `${pumpLeaks} observations`, relevance: 'HIGH', details: '6 seal-related in Line 2 pump area.' },
        { id: `ev-safety-${Date.now()+1}`, sourceType: 'MAINTENANCE EVENT', title: 'Post-Maintenance Pattern', metric: '5 within 14 days', relevance: 'MEDIUM', details: 'Temporal cluster detected.' }
      );
      return {
        id: `inv-safety-${Date.now()}`, timestamp: new Date().toISOString(), query,
        status: 'COMPLETED', progress: 100,
        executiveSummary: `Found ${pumpLeaks} leakage observations in Line 2 pump area. 6 involve seal leakage. 5 of ${pumpLeaks} occurred within 14 days of maintenance. Pattern suggests possible maintenance quality review needed.`,
        findings, evidenceChain: evidence
      };
    }
    
    // Pattern 4: Quality/Supplier
    if (q.includes('quality') || q.includes('supplier') || q.includes('product x') || q.includes('primechem') || q.includes('apex')) {
      const primeChem = this.suppliers.find(s => s.name === 'PrimeChem Industries');
      const apex = this.suppliers.find(s => s.name === 'Apex Additives');
      findings.push(
        { type: 'FACT', title: 'Supplier Performance Gap', details: `PrimeChem: ${primeChem?.qualityAcceptance}% quality. Apex: ${apex?.qualityAcceptance}% quality.`, evidenceText: `PrimeChem moisture variability is 2.1x higher.`, confidence: 100, sources: ['Supplier Records'] },
        { type: 'CORRELATION', title: 'Moisture vs Product Deviation', details: 'PrimeChem 13.8% avg deviation vs Apex 4.2%.', evidenceText: 'Correlation is strong (84% confidence).', confidence: 84, sources: ['Batch Analysis'] },
        { type: 'RECOMMENDATION', title: 'Controlled Comparison Trial', details: 'Run Apex vs PrimeChem materials at constant conditions.', evidenceText: 'Confirmed causation requires controlled experiment.', confidence: 90, sources: ['Quality Engineering'] }
      );
      evidence.push(
        { id: `ev-quality-${Date.now()}`, sourceType: 'QUALITY RECORD', title: 'PrimeChem Variability', metric: '2.1x higher moisture', relevance: 'HIGH', details: 'Correlates with 13.8% avg deviation.' },
        { id: `ev-quality-${Date.now()+1}`, sourceType: 'PRODUCTION RECORD', title: 'Batch B2407 Quality Issue', metric: 'Under review', relevance: 'HIGH', details: 'Product X concentration deviation.' }
      );
      return {
        id: `inv-quality-${Date.now()}`, timestamp: new Date().toISOString(), query,
        status: 'COMPLETED', progress: 100,
        executiveSummary: `PrimeChem Industries shows ${primeChem?.deliveryReliability}% delivery reliability vs Apex ${apex?.deliveryReliability}%. Moisture variability is 2.1x higher. Product X concentration deviation averages 13.8% for PrimeChem-sourced batches vs 4.2% for Apex. Controlled comparison is recommended to confirm causation.`,
        findings, evidenceChain: evidence
      };
    }
    
    // Default: Return general investigation
    return this.investigations[0];
  }
}

export const dataService = PlantDataService.getInstance();