import { 
  Plant, ProductionLine, Equipment, Batch, Supplier, 
  Material, PurchaseOrder, PlantEvent, SafetyObservation, 
  WorkOrder, Document, PlantMemoryEntry, Investigation, EvidenceCard,
  Notification, ShiftHandover, AuditLogEntry
} from './types';

// ==========================================
// 1. SEEDED METRIC CONSTANTS (Source of Truth)
// ==========================================
export const DEMO_METRICS = {
  B2407_CODE: 'B2407',
  B2398_CODE: 'B2398',
  P204_TAG: 'P-204',
  RM14_CODE: 'RM-14',
  STEAM_PRESSURE_AFFECTED: 3.2,
  STEAM_PRESSURE_BASELINE: 4.1,
  B2407_DEVIATION: 74,
  B2407_HEATING_DEVIATION: 41,
  B2407_TRANSFER_DEVIATION: 25,
  B2407_EXPECTED_CYCLE: 262,
  B2407_ACTUAL_CYCLE: 336,
  P204_VIBRATION: 7.2,
  P204_VIBRATION_BASELINE: 5.8,
  P204_VIBRATION_PCT: 18,
  RM14_COVERAGE: 2.3,
  RM14_STOCK: 2300,
  RM14_CONSUMPTION: 1000,
  SUPPLIER_LEAD_TIME: 6.2,
  HISTORICAL_SIMILARITY: 87,
  PRIMECHEM_MOISTURE_MULTIPLE: 2.1,
  PRIMECHEM_DEVIATION_AVG: 13.8,
  APEX_DEVIATION_AVG: 4.2
};

type ApiEnvelope<T> = { success: boolean; data: T };

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`${response.status} ${response.statusText}: ${message}`);
  }

  const payload = (await response.json()) as ApiEnvelope<T>;
  if (!payload.success) {
    throw new Error('API returned unsuccessful response');
  }

  return payload.data;
}

// ==========================================
// 2. SEEDING THE DATASETS
// ==========================================

export const initialPlant: Plant = {
  id: 'plant-nsc-01',
  code: 'NSC-01',
  name: 'Nashik Specialty Chemicals Plant',
  location: 'Nashik, Maharashtra, India',
  state: 'RUNNING',
  shift: 'SHIFT B',
  activeRisksCount: 5
};

export const initialLines: ProductionLine[] = [
  { id: 'L-1', name: 'Line 1 - Specialty Solvents', description: 'Solvent extraction and purification', status: 'RUNNING', achievementToday: 94.2, averageCycleTime: 180 },
  { id: 'L-2', name: 'Line 2 - Process Additives', description: 'Batch reaction & polymer additives', status: 'ATTENTION', achievementToday: 76.5, averageCycleTime: 262 },
  { id: 'L-3', name: 'Line 3 - Performance Chemicals', description: 'Catalytic synthesis and high purity blending', status: 'RUNNING', achievementToday: 91.8, averageCycleTime: 310 }
];

export const initialSuppliers: Supplier[] = [
  { id: 's-1', name: 'Apex Additives', deliveryReliability: 96.4, qualityAcceptance: 98.2, coaVariabilityValue: 0.08, leadTimeDays: 4.5, openIssuesCount: 0 },
  { id: 's-2', name: 'Western Solvents', deliveryReliability: 92.1, qualityAcceptance: 95.0, coaVariabilityValue: 0.12, leadTimeDays: 5.0, openIssuesCount: 1 },
  { id: 's-3', name: 'PrimeChem Industries', deliveryReliability: 81.3, qualityAcceptance: 88.5, coaVariabilityValue: 0.18, leadTimeDays: 6.2, openIssuesCount: 3 },
  { id: 's-4', name: 'Nova Materials', deliveryReliability: 94.8, qualityAcceptance: 97.4, coaVariabilityValue: 0.09, leadTimeDays: 7.0, openIssuesCount: 0 },
  { id: 's-5', name: 'ChemSource Industries', deliveryReliability: 93.3, qualityAcceptance: 94.1, coaVariabilityValue: 0.11, leadTimeDays: 5.5, openIssuesCount: 1 }
];

export const initialMaterials: Material[] = [
  { id: 'm-1', code: 'RM-14', name: 'Process Additive RM-14', stockLevel: DEMO_METRICS.RM14_STOCK, dailyConsumption: DEMO_METRICS.RM14_CONSUMPTION, coverageDays: DEMO_METRICS.RM14_COVERAGE, minBufferDays: 5.0, unit: 'kg' },
  { id: 'm-2', code: 'OL-08', name: 'Oleamide Pure', stockLevel: 8500, dailyConsumption: 1200, coverageDays: 7.1, minBufferDays: 4.0, unit: 'kg' },
  { id: 'm-3', code: 'IS-02', name: 'Isopar-L Solvent', stockLevel: 22000, dailyConsumption: 3500, coverageDays: 6.3, minBufferDays: 3.5, unit: 'L' },
  { id: 'm-4', code: 'SV-12', name: 'Solvent S-12', stockLevel: 14000, dailyConsumption: 2000, coverageDays: 7.0, minBufferDays: 3.0, unit: 'L' },
  { id: 'm-5', code: 'CT-44', name: 'Catalyst C-4', stockLevel: 890, dailyConsumption: 110, coverageDays: 8.1, minBufferDays: 5.0, unit: 'kg' }
];

export const initialPOs: PurchaseOrder[] = [
  { id: 'po-1', orderNumber: 'PO-2026-8801', materialCode: 'RM-14', supplierName: 'PrimeChem Industries', quantity: 6000, status: 'DELAYED', dueDate: '2026-07-06' },
  { id: 'po-2', orderNumber: 'PO-2026-8802', materialCode: 'OL-08', supplierName: 'Apex Additives', quantity: 8000, status: 'SHIPPED', dueDate: '2026-07-10' },
  { id: 'po-3', orderNumber: 'PO-2026-8803', materialCode: 'IS-02', supplierName: 'Western Solvents', quantity: 20000, status: 'PENDING', dueDate: '2026-07-12' }
];

export const initialEquipment: Equipment[] = [
  // Line 2
  { id: 'eq-r201', tag: 'R-201', name: 'Batch Reactor 201', lineId: 'L-2', area: 'Line 2 - Reacting', type: 'REACTOR', status: 'HEALTHY', healthScore: 92, lastMaintenance: '2026-05-14', details: 'Jacketed glass-lined chemical synthesis reactor, 15,000L.', measurements: { temperature: 84.7, pressure: 3.8, speed: 182 } },
  { id: 'eq-r202', tag: 'R-202', name: 'Batch Reactor 202', lineId: 'L-2', area: 'Line 2 - Reacting', type: 'REACTOR', status: 'HEALTHY', healthScore: 91, lastMaintenance: '2026-06-02', details: 'Glass-lined jacketed batch reactor, 15,000L.', measurements: { temperature: 72.3, pressure: 1.2, speed: 120 } },
  { id: 'eq-p201', tag: 'P-201', name: 'Raw Material Feed Pump', lineId: 'L-2', area: 'Line 2 - Feeding', type: 'PUMP', status: 'MONITOR', healthScore: 78, lastMaintenance: '2026-06-25', details: 'Centrifugal dosing feed pump.', measurements: { vibration: 6.2, bearingTemp: 68, motorCurrent: 32.1 } },
  { id: 'eq-p204', tag: 'P-204', name: 'Reactor Feed Pump', lineId: 'L-2', area: 'Line 2 - Feeding', type: 'PUMP', status: 'ATTENTION', healthScore: 72, lastMaintenance: '2026-07-02', details: 'High-pressure feed delivery pump, drive-end bearing monitored.', measurements: { vibration: DEMO_METRICS.P204_VIBRATION, vibrationBaseline: DEMO_METRICS.P204_VIBRATION_BASELINE, bearingTemp: 84, motorCurrent: 48.2, suctionPressure: 1.9, dischargePressure: 4.1 } },
  { id: 'eq-p205', tag: 'P-205', name: 'Product Transfer Pump', lineId: 'L-2', area: 'Line 2 - Transfer', type: 'PUMP', status: 'HEALTHY', healthScore: 89, lastMaintenance: '2026-05-20', details: 'Positive displacement transfer pump.', measurements: { vibration: 4.8, bearingTemp: 61, motorCurrent: 28.4 } },
  { id: 'eq-ag201', tag: 'AG-201', name: 'Reactor Agitator Drive', lineId: 'L-2', area: 'Line 2 - Reacting', type: 'AGITATOR', status: 'HEALTHY', healthScore: 94, lastMaintenance: '2026-04-18', details: 'Variable frequency drive agitator motor, 45kW.', measurements: { speed: 182, motorCurrent: 55.4 } },
  { id: 'eq-e201', tag: 'E-201', name: 'Condenser Heat Exchanger', lineId: 'L-2', area: 'Line 2 - Utility Exchange', type: 'EXCHANGER', status: 'HEALTHY', healthScore: 90, lastMaintenance: '2026-03-12', details: 'Shell and tube utility heat exchanger.', measurements: { temperature: 38.6, pressure: 2.1 } },
  // Utilities
  { id: 'eq-b101', tag: 'B-101', name: 'Main Utility Steam Boiler', lineId: 'L-2', area: 'Utility Plant', type: 'BOILER', status: 'ATTENTION', healthScore: 76, lastMaintenance: '2026-06-10', details: 'Industrial gas-fired steam boiler, 15 Tonne/hr capacity.', measurements: { steamPressure: DEMO_METRICS.STEAM_PRESSURE_AFFECTED, pressure: 8.5, temperature: 180 } },
  { id: 'eq-c201', tag: 'C-201', name: 'Utility Air Compressor', lineId: 'L-2', area: 'Utility Plant', type: 'COMPRESSOR', status: 'HEALTHY', healthScore: 88, lastMaintenance: '2026-02-15', details: 'Rotary screw air compressor system.', measurements: { dischargePressure: 7.2, temperature: 48.0 } },
  { id: 'eq-ct101', tag: 'CT-101', name: 'Cooling Tower', lineId: 'L-2', area: 'Utility Plant', type: 'TOWER', status: 'HEALTHY', healthScore: 93, lastMaintenance: '2026-05-08', details: 'Induced draft cooling tower unit.', measurements: { temperature: 28.2, speed: 720 } }
];

// Algorithmic Seeding of 50 Batches
export const initialBatches: Batch[] = (() => {
  const list: Batch[] = [];
  const startDay = new Date('2026-06-08T08:00:00Z');
  
  for (let i = 0; i < 50; i++) {
    const isB2407 = i === 49; // Let B2407 be the latest batch
    const isB2398 = i === 40; // Reference normal batch
    const batchId = `b-rec-${1000 + i}`;
    const batchCode = `B${2358 + i}`;
    
    // Determine product (varying cycles)
    const productType = i % 3 === 0 ? 'Product X' : (i % 3 === 1 ? 'Product Y' : 'Product Z');
    const expected = productType === 'Product X' ? 262 : (productType === 'Product Y' ? 200 : 340);
    
    let actual = expected;
    let dev = 0;
    
    if (isB2407) {
      actual = expected + DEMO_METRICS.B2407_DEVIATION; // 336
      dev = DEMO_METRICS.B2407_DEVIATION; // +74
    } else if (i % 8 === 0 && !isB2398) {
      dev = Math.floor(Math.random() * 15) + 5;
      actual = expected + dev;
    }
    
    const bStartTime = new Date(startDay.getTime() + i * 14 * 60 * 60 * 1000);
    const bEndTime = new Date(bStartTime.getTime() + actual * 60 * 1000);
    
    // Stages
    const chargingExp = Math.floor(expected * 0.12);
    const heatingExp = Math.floor(expected * 0.32);
    const reactionExp = Math.floor(expected * 0.35);
    const transferExp = Math.floor(expected * 0.21);
    
    let chargingAct = chargingExp;
    let heatingAct = heatingExp;
    let reactionAct = reactionExp;
    let transferAct = transferExp;
    
    if (isB2407) {
      chargingAct = 32;
      heatingAct = 125;
      reactionAct = 100;
      transferAct = 59;
    }
    
    const stages = [
      { name: 'CHARGING' as const, expectedDuration: chargingExp, actualDuration: chargingAct, deviation: chargingAct - chargingExp, status: 'COMPLETED' as const },
      { name: 'HEATING' as const, expectedDuration: heatingExp, actualDuration: heatingAct, deviation: heatingAct - heatingExp, status: 'COMPLETED' as const },
      { name: 'REACTION' as const, expectedDuration: reactionExp, actualDuration: reactionAct, deviation: reactionAct - reactionExp, status: 'COMPLETED' as const },
      { name: 'TRANSFER' as const, expectedDuration: transferExp, actualDuration: transferAct, deviation: transferAct - transferExp, status: 'COMPLETED' as const }
    ];
    
    // Raw materials
    const supplierX = i % 2 === 0 ? 'PrimeChem Industries' : 'Apex Additives';
    const moistureVal = supplierX === 'PrimeChem Industries' ? 0.38 + (isB2407 ? 0.08 : (Math.random() - 0.5) * 0.1) : 0.18 + (Math.random() - 0.5) * 0.05;
    
    const rawMaterials = [
      { materialName: 'RM-14', batchNumber: `RM14-B${120 + i}`, supplierName: supplierX, moistureContent: parseFloat(moistureVal.toFixed(3)), quantityUsed: 1000 },
      { materialName: 'Oleamide', batchNumber: `OL-A-${240 + i}`, supplierName: 'Western Solvents', moistureContent: 0.12, quantityUsed: 1200 },
      { materialName: 'Isopar-L', batchNumber: `IS-L-${540 + i}`, supplierName: 'Western Solvents', moistureContent: 0.03, quantityUsed: 3500 }
    ];
    
    // Dynamic process trends
    const timestamps: string[] = [];
    const temperature: number[] = [];
    const pressure: number[] = [];
    const steamPressure: number[] = [];
    const agitatorRPM: number[] = [];
    const flowRate: number[] = [];
    
    const ticksCount = 20;
    const stageMinutes = actual / ticksCount;
    
    for (let t = 0; t <= ticksCount; t++) {
      const minOffset = Math.round(t * stageMinutes);
      const timeStr = new Date(bStartTime.getTime() + minOffset * 60 * 1000).toISOString().substring(11, 16);
      timestamps.push(timeStr);
      
      let temp = 25;
      if (t <= 4) {
        temp = 25 + t * 2;
      } else if (t <= 12) {
        const heatingFrac = (t - 4) / 8;
        temp = 33 + heatingFrac * 52;
      } else if (t <= 17) {
        temp = 85 + (Math.random() - 0.5) * 1.0;
      } else {
        temp = 85 - (t - 17) * 10;
      }
      temperature.push(parseFloat(temp.toFixed(1)));
      
      let steam = 4.1;
      if (t > 4 && t <= 12) {
        steam = isB2407 ? DEMO_METRICS.STEAM_PRESSURE_AFFECTED : (isB2398 ? 4.1 : 4.1 - (i % 7 === 0 ? 0.4 : 0));
      }
      steamPressure.push(parseFloat((steam + (Math.random() - 0.5) * 0.1).toFixed(1)));
      
      let rpm = 0;
      if (t > 2 && t <= 17) {
        rpm = 180 + Math.sin(t) * 5;
      }
      agitatorRPM.push(Math.round(rpm));
      
      let flow = 0;
      if (t >= 2 && t <= 5) {
        flow = 35 + (isB2407 && t === 5 ? -8 : 0);
      } else if (t >= 18) {
        flow = 45;
      }
      flowRate.push(flow);
      
      let pres = 1.0;
      if (t >= 10 && t <= 17) {
        pres = 3.5 + Math.sin(t * 2) * 0.3;
      }
      pressure.push(parseFloat(pres.toFixed(1)));
    }
    
    list.push({
      id: batchId,
      code: batchCode,
      productName: productType,
      lineId: 'L-2',
      status: isB2407 ? 'REVIEW' : 'COMPLETED',
      startTime: bStartTime.toISOString(),
      endTime: bEndTime.toISOString(),
      expectedCycleTime: expected,
      actualCycleTime: actual,
      deviation: dev,
      stages,
      rawMaterials,
      trends: { timestamps, temperature, pressure, steamPressure, agitatorRPM, flowRate }
    });
  }
  
  return list;
})();

// Safety observations: 8 oil leaks, 40 total
export const initialSafetyObservations: SafetyObservation[] = (() => {
  const list: SafetyObservation[] = [];
  const locations = ['Line 1 Solvent Room', 'Line 2 Pump Area', 'Line 3 Packing Floor', 'Utility Boiler Block', 'Warehouse A'];
  
  const dates = [
    '2026-07-06T14:22:00Z', '2026-07-05T09:12:00Z', '2026-07-03T11:45:00Z', 
    '2026-07-01T16:30:00Z', '2026-06-29T10:15:00Z', '2026-06-27T08:05:00Z',
    '2026-06-24T15:20:00Z', '2026-06-22T13:40:00Z'
  ];
  
  for (let j = 0; j < 8; j++) {
    const isP204 = j % 3 === 0;
    list.push({
      id: `safety-l2-leak-${j}`,
      timestamp: dates[j],
      type: 'Unsafe Condition',
      location: 'Line 2 Pump Area',
      equipmentTag: isP204 ? 'P-204' : (j % 2 === 0 ? 'P-201' : 'P-205'),
      description: `Minor lube oil leakage observed near ${isP204 ? 'P-204' : 'pump'} couplings on the concrete base. Floor is slippery.`,
      consequence: 'Operator slip hazard / equipment bearing starvation risk',
      reportedBy: j % 2 === 0 ? 'Rahul Sharma (Operator)' : 'Vikram Patel (Shift Supervisor)',
      riskRating: 'MEDIUM',
      status: j < 2 ? 'REQUIRES INVESTIGATION' : 'RESOLVED',
      isVoiceTranscribed: j === 0,
      transcription: j === 0 ? "P-204 ke paas seal se oil leak ho raha hai aur floor slippery hai." : undefined
    });
  }
  
  const safetyTypes = ['Unsafe Condition', 'Unsafe Act', 'Near Miss', 'Positive Feedback'] as const;
  for (let k = 0; k < 32; k++) {
    const type = safetyTypes[k % 4];
    const loc = locations[k % locations.length];
    const daysAgo = k + 4;
    const dateStr = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
    
    list.push({
      id: `safety-gen-${k}`,
      timestamp: dateStr,
      type,
      location: loc,
      description: `Observation details regarding ${type.toLowerCase()} in ${loc}. Checked local safety checklist.`,
      consequence: type === 'Near Miss' ? 'Potential minor injury or process interruption' : 'None major',
      reportedBy: 'EHS Inspector',
      riskRating: k % 5 === 0 ? 'HIGH' : (k % 2 === 0 ? 'MEDIUM' : 'LOW'),
      status: k < 5 ? 'OPEN' : 'RESOLVED'
    });
  }
  
  return list;
})();

// Seed 20 historical maintenance events and 20 work orders
export const initialWorkOrders: WorkOrder[] = (() => {
  const list: WorkOrder[] = [
    {
      id: 'wo-24071',
      code: 'WO-24071',
      equipmentTag: 'P-204',
      title: 'Vibration & Bearing Temp Investigation',
      description: 'P-204 vibration level has escalated to 7.2 mm/s (18% above 30-day baseline). Drive-end bearing temperature has reached 84°C.',
      priority: 'HIGH',
      status: 'IN PROGRESS',
      assignedTo: 'Arjun Mehta',
      createdDate: '2026-07-07T10:05:00Z'
    }
  ];
  
  const issues = [
    { title: 'Pump basebolt tightening', desc: 'Slight loosening of base bolts leading to structural vibration.', tag: 'P-201' },
    { title: 'Strainer cleaning', desc: 'Suction strainer clogged with particles resulting in reduced head.', tag: 'P-204' },
    { title: 'Mechanical seal replacement', desc: 'Seal leakage flagged under safety logs.', tag: 'P-205' },
    { title: 'Agitator drive lubrication', desc: 'VFD agitator motor casing bearing greasing required.', tag: 'AG-201' },
    { title: 'Boiler safety valve testing', desc: 'Annual safety override calibration.', tag: 'B-101' },
    { title: 'Exchanger backflushing', desc: 'Reduced heat exchange efficiency on coolant tubes.', tag: 'E-201' }
  ];
  
  for (let w = 1; w < 20; w++) {
    const issue = issues[w % issues.length];
    const daysAgo = w * 2;
    const woDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
    list.push({
      id: `wo-gen-${w}`,
      code: `WO-240${71 - w}`,
      equipmentTag: issue.tag,
      title: issue.title,
      description: issue.desc,
      priority: w % 4 === 0 ? 'HIGH' : 'MEDIUM',
      status: w < 3 ? 'OPEN' : 'VERIFIED',
      assignedTo: w % 2 === 0 ? 'Suresh Kumar' : 'Arjun Mehta',
      createdDate: woDate,
      resolvedDate: w >= 3 ? new Date(new Date(woDate).getTime() + 6 * 60 * 60 * 1000).toISOString() : undefined,
      confirmedRootCause: w >= 3 ? 'Standard wear and tear' : undefined,
      actionTaken: w >= 3 ? 'Completed task and torqued to specs.' : undefined,
      partsReplaced: w % 3 === 0 ? ['Gaskets', 'Lubricants'] : []
    });
  }
  
  return list;
})();

export const initialMaintenanceEvents = (() => {
  const list = [
    {
      id: 'maint-hist-p204-1',
      date: '2025-08-14',
      tag: 'P-204',
      title: 'Drive-End Bearing Failure & Overhaul',
      description: 'Sudden failure of drive-end roller bearing caused by lubrication failure. Shaft and housing repaired. Vibration monitoring re-calibrated.',
      downtimeHours: 18.5,
      cost: 450000,
      engineer: 'Arjun Mehta'
    },
    {
      id: 'maint-hist-st14-1',
      date: '2026-05-18',
      tag: 'ST-14',
      title: 'Steam Trap ST-14 Diagnostic & Clean',
      description: 'Found steam trap ST-14 locked open, discharging steam directly into return lines. Condensate steam trap replaced. Corrected header pressure drops.',
      downtimeHours: 1.0,
      cost: 25000,
      engineer: 'Suresh Kumar'
    }
  ];
  
  for (let idx = 3; idx <= 20; idx++) {
    const daysAgo = idx * 15;
    const dateStr = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const tags = ['P-201', 'P-205', 'R-201', 'E-201', 'AG-201', 'B-101', 'C-201'];
    list.push({
      id: `maint-generic-${idx}`,
      date: dateStr,
      tag: tags[idx % tags.length],
      title: 'Scheduled Lubrication & Inspection',
      description: 'Standard preventive maintenance procedures completed. Checked bearing play and alignment.',
      downtimeHours: 2.5,
      cost: 15000,
      engineer: 'Arjun Mehta'
    });
  }
  return list;
})();

export const initialQualityDeviations = (() => {
  const list = [
    {
      id: 'q-dev-1',
      batchCode: 'B2407',
      productName: 'Product X',
      parameter: 'Concentration Deviation',
      deviationValue: '13.8%',
      status: 'UNDER_REVIEW',
      date: '2026-07-08',
      supplierName: 'PrimeChem Industries',
      moistureContent: 0.46
    }
  ];
  
  for (let q = 2; q <= 15; q++) {
    const isPrimeChemName = q % 3 === 0;
    list.push({
      id: `q-dev-gen-${q}`,
      batchCode: `B${2407 - q}`,
      productName: q % 2 === 0 ? 'Product X' : 'Product Y',
      parameter: 'Impurity Level',
      deviationValue: isPrimeChemName ? '11.8%' : '4.2%',
      status: 'RESOLVED',
      date: new Date(Date.now() - q * 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      supplierName: isPrimeChemName ? 'PrimeChem Industries' : 'Apex Additives',
      moistureContent: isPrimeChemName ? 0.38 : 0.15
    });
  }
  return list;
})();

// Fictional Documents Database: 48 documents
export const initialDocuments: Document[] = (() => {
  const codes = ['SOP-PMP', 'SOP-RCT', 'SDS-MAT', 'MAN-EQ', 'PID-L2', 'SOP-SAF', 'SOP-QLT', 'COA-PRM'];
  const types = ['SOP', 'SOP', 'SDS', 'Equipment Manual', 'P&ID', 'Safety Procedure', 'Quality Procedure', 'COA'] as const;
  const list: Document[] = [
    {
      id: 'doc-sop-p204',
      code: 'SOP-PMP-04',
      title: 'Standard Operating Procedure: Feed Pump Startup and Stop Sequence',
      type: 'SOP',
      revision: '3',
      author: 'EHS Committee / Plant Engineering',
      publishDate: '2025-03-24',
      contentSummary: `Standard instructions for starting feed pumps (P-201 to P-205). SECTION 4.2: Before starting the motor drive, verify suction valve is 100% open. Check that lube oil level reaches the midpoint indicator. Start motor and run at 1200 RPM for 3 minutes. Slowly open the outlet discharge valve. Do not operate pump if suction pressure drops below 1.8 bar...`,
      relatedEntityTag: 'P-204',
      lastUpdated: '2025-03-24'
    }
  ];
  
  for (let d = 1; d <= 48; d++) {
    const catIdx = d % codes.length;
    const codeStr = `${codes[catIdx]}-${String(d).padStart(2, '0')}`;
    const docType = types[catIdx];
    const pubDate = new Date(Date.now() - d * 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    list.push({
      id: `doc-gen-${d}`,
      code: codeStr,
      title: `${docType} Details for NSC Plant Operations Block ${d}`,
      type: docType,
      revision: '1',
      author: 'Operations Quality Dept',
      publishDate: pubDate,
      contentSummary: `Content summary details for document ${codeStr} of type ${docType}. Provides instructions, safety notes, parameter baselines, and calibration constants key to Shift A/B engineers.`,
      relatedEntityTag: d % 3 === 0 ? 'P-204' : (d % 4 === 0 ? 'R-201' : undefined),
      lastUpdated: pubDate
    });
  }
  
  return list;
})();

// Seeding 20 Plant Memory Entries
export const initialPlantMemory: PlantMemoryEntry[] = (() => {
  const list: PlantMemoryEntry[] = [
    {
      id: 'mem-1',
      entityTag: 'ST-14',
      symptom: 'Low steam header pressure',
      operatingCondition: 'High demand from Line 3 polymerizer heating cycle',
      confirmedRootCause: 'Steam trap ST-14 locked open causing steam to escape directly to condensate line.',
      actionTaken: 'Replaced ST-14 condensate steam trap internals; added strainer.',
      resultFeedback: 'Steam pressure immediately stabilized at 4.1 bar under high demand.',
      verifiedBy: 'Suresh Kumar (Utilities Lead Engineer)',
      verifiedDate: '2026-05-19',
      isVerified: true,
      title: 'ST-14 Steam Trap Failure',
      description: 'Steam trap ST-14 locked open causing steam to escape directly to condensate line. Replaced internals and added strainer.',
      category: 'EQUIPMENT',
      confidence: 100,
      createdDate: '2026-05-19'
    },
    {
      id: 'mem-p204-strainer',
      entityTag: 'P-204',
      symptom: 'Elevated vibration and suction head drop',
      operatingCondition: 'RM-14 dosing rate > 40 L/min',
      confirmedRootCause: 'Partial suction strainer blockage due to crystallization of additive impurities.',
      actionTaken: 'Flushed pump suction manifold and cleaned stainless strainer mesh.',
      resultFeedback: 'Vibration dropped back below 5.8 mm/s baseline, suction pressure restored.',
      verifiedBy: 'Arjun Mehta (Maintenance Tech Leader)',
      verifiedDate: '2026-03-29',
      isVerified: true,
      title: 'P-204 Suction Strainer Blockage',
      description: 'Partial suction strainer blockage due to crystallization of additive impurities. Flushed and cleaned.',
      category: 'EQUIPMENT',
      confidence: 100,
      createdDate: '2026-03-29'
    }
  ];
  
  const tags = ['P-201', 'P-205', 'R-201', 'R-202', 'B-101', 'E-201', 'AG-201', 'C-201', 'RM-14'];
  const causes = [
    'Loose coupling bolts on drive shaft', 'Gasket blowout on reactor seal', 
    'Scale build-up inside boiler tubes', 'Thermal bypass valve malfunction', 
    'VFD harmonics interference'
  ];
  
  for (let m = 3; m <= 20; m++) {
    const tag = tags[m % tags.length];
    const isVerified = m % 3 !== 0;
    const createdDate = new Date(Date.now() - m * 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    list.push({
      id: `mem-gen-${m}`,
      entityTag: tag,
      symptom: `Abnormal performance issue on ${tag}`,
      operatingCondition: 'Summer production loads',
      confirmedRootCause: causes[m % causes.length],
      actionTaken: 'Repaired casing and tightened mount fittings.',
      resultFeedback: 'Returned to standard operating margins.',
      verifiedBy: m % 2 === 0 ? 'Arjun Mehta' : 'Suresh Kumar',
      verifiedDate: createdDate,
      isVerified,
      title: `${tag} - ${causes[m % causes.length].substring(0, 30)}`,
      description: `${causes[m % causes.length]} on ${tag}. Repaired and returned to standard operating margins.`,
      category: isVerified ? 'EQUIPMENT' : 'PROCESS',
      confidence: isVerified ? 95 : 72,
      createdDate
    });
  }
  
  return list;
})();

// Seed Plant Timeline Events: 100 events
export const initialPlantEvents: PlantEvent[] = (() => {
  const list: PlantEvent[] = [
    { id: 'ev-b-start', timestamp: '08:21', category: 'PRODUCTION', severity: 'INFO', title: 'Line 2 Production Start', description: 'Batch B2407 initial feedstock loading initialized for Product X.', entityTag: 'B2407', entityType: 'batch' },
    { id: 'ev-b-heating', timestamp: '08:42', category: 'PRODUCTION', severity: 'INFO', title: 'Batch B2407 Heating Stage Started', description: 'Vessel jacket steam injection valve open.', entityTag: 'B2407', entityType: 'batch' },
    { id: 'ev-steam-drop', timestamp: '09:07', category: 'PROCESS', severity: 'WARNING', title: 'Boiler Steam Pressure Below Baseline', description: `Steam header pressure measured at ${DEMO_METRICS.STEAM_PRESSURE_AFFECTED} bar (Expected baseline: ${DEMO_METRICS.STEAM_PRESSURE_BASELINE} bar).`, entityTag: 'B-101', entityType: 'equipment', expandedDetails: 'Multiple heating valves open on Line 3. Boiler B-101 fired at maximum rate, but steam line pressure remains depressed. Recommending inspection of Steam Trap lines.' },
    { id: 'ev-heat-dev', timestamp: '09:18', category: 'AI DETECTION', severity: 'WARNING', title: 'R-201 Heating Rate Deviation Detected', description: 'Heating rate at 0.48°C/min (normal: 0.72°C/min), correlating with low steam header pressure.', entityTag: 'R-201', entityType: 'equipment' },
    { id: 'ev-p204-vib', timestamp: '09:42', category: 'EQUIPMENT', severity: 'WARNING', title: 'Feed Pump P-204 Vibration Alert', description: `Vibration at ${DEMO_METRICS.P204_VIBRATION} mm/s (operating baseline: ${DEMO_METRICS.P204_VIBRATION_BASELINE} mm/s). Drive-end bearing temperature climbing.`, entityTag: 'P-204', entityType: 'equipment' },
    { id: 'ev-shift-ack', timestamp: '09:46', category: 'HUMAN OBSERVATION', severity: 'INFO', title: 'Shift Supervisor Acknowledged Warning', description: 'Vikram Patel logged warning and requested maintenance inspection. Lube oil levels verified.' },
    { id: 'ev-wo-create', timestamp: '10:05', category: 'MAINTENANCE', severity: 'INFO', title: 'Work Order WO-24071 Created', description: 'P-204 high-vibration engineering diagnostic assigned to Arjun Mehta.', entityTag: 'WO-24071' },
    { id: 'ev-p204-inspect', timestamp: '10:31', category: 'MAINTENANCE', severity: 'INFO', title: 'P-204 Lubrication Flushing Conducted', description: 'Maintenance technician checked lube oil. Noticed black discoloration. Flushing completed.', entityTag: 'P-204' },
    { id: 'ev-p204-bearing', timestamp: '11:14', category: 'AI DETECTION', severity: 'CRITICAL', title: 'P-204 Drive-End Bearing Warning', description: `Casing temperature matches historical profile (9 days before August 2025 bearing failure).`, entityTag: 'P-204', entityType: 'equipment' },
    { id: 'ev-p204-service', timestamp: '11:42', category: 'MAINTENANCE', severity: 'INFO', title: 'Pump P-204 Returned to Dosing Activity', description: 'Agitator and feed cycles re-engaged.', entityTag: 'P-204' },
    { id: 'ev-b-cycle', timestamp: '13:18', category: 'PRODUCTION', severity: 'WARNING', title: 'Batch Cycle Deviation Exceeded 45 Minutes', description: 'B2407 remains in heating hold due to slow temperature ramp.', entityTag: 'B2407' },
    { id: 'ev-safety-leak', timestamp: '14:32', category: 'SAFETY', severity: 'WARNING', title: 'Safety Observation Reported', description: 'Oil leakage near Line 2 pump base. Slip risk flagged.', entityTag: 'P-204' },
    { id: 'ev-sc-delay', timestamp: '16:20', category: 'SUPPLY CHAIN', severity: 'CRITICAL', title: 'Additive RM-14 Logistics Alert', description: `PO-2026-8801 delayed at regional terminal. Facility stock coverage decreased to 2.3 days.`, entityTag: 'RM-14', entityType: 'material' },
    { id: 'ev-brain-warn', timestamp: '18:42', category: 'AI DETECTION', severity: 'CRITICAL', title: 'PLANTBRAIN Operational Continuity Alert', description: 'Multifactor risk detected on Line 2 (vibration + quality moisture + raw materials stockout).', entityTag: 'L-2' }
  ];
  
  const categories = ['PROCESS', 'MAINTENANCE', 'PRODUCTION', 'QUALITY', 'SAFETY'] as const;
  const severities = ['INFO', 'WARNING'] as const;
  
  for (let e = 15; e <= 100; e++) {
    const hour = String(10 + (e % 12)).padStart(2, '0');
    const min = String((e * 7) % 60).padStart(2, '0');
    const dateStr = `${hour}:${min}`;
    const cat = categories[e % categories.length];
    
    list.push({
      id: `ev-gen-${e}`,
      timestamp: dateStr,
      category: cat,
      severity: severities[e % severities.length],
      title: `${cat} Event Log Entry #${e}`,
      description: `Daily log verification for NSC-01 plant block. Operations parameters are inside standard ranges.`,
      entityTag: e % 5 === 0 ? 'P-201' : (e % 7 === 0 ? 'R-202' : undefined)
    });
  }
  
  return list;
})();

export const initialInvestigations: Investigation[] = [
  {
    id: 'inv-l2-production-loss',
    timestamp: '2026-07-08T18:10:00Z',
    query: 'Why was production lower yesterday?',
    status: 'COMPLETED',
    progress: 100,
    executiveSummary: 'Production was 11.7% below the 30-day operating average, with the primary bottleneck located on Line 2. Batch B2407 exceeded expected cycle time by 74 minutes, with 41 minutes (71% of deviation) occurring during reactor heating and 25 minutes during transfer. Reduced steam pressure (3.2 bar vs 4.1 bar) and P-204 feed pump vibration (+18%) represent key contributing vectors.',
    evidenceChain: [
      { id: 'evc-1', sourceType: 'PROCESS HISTORIAN', title: 'Steam Header Pressure Drop', metric: '3.2 bar (baseline 4.1 bar)', relevance: 'HIGH', details: 'Depressed header pressure during B2407 heating cycles.', entityTag: 'B-101', entityType: 'equipment' },
      { id: 'evc-2', sourceType: 'PRODUCTION RECORD', title: 'Batch B2407 Delay', metric: '+74 mins cycle time', relevance: 'HIGH', details: 'Extended heating and transfer operations.', entityTag: 'B2407', entityType: 'batch' },
      { id: 'evc-3', sourceType: 'EQUIPMENT TREND', title: 'P-204 Vibration Elevation', metric: `7.2 mm/s vs 5.8 baseline`, relevance: 'HIGH', details: '18% vibration increase over 7 days.', entityTag: 'P-204', entityType: 'equipment' },
      { id: 'evc-4', sourceType: 'MAINTENANCE EVENT', title: 'Historical Bearing Crash', metric: '87% pattern similarity', relevance: 'HIGH', details: 'Matches baseline vibration signature prior to August 2025 failure.', entityTag: 'P-204', entityType: 'equipment' },
      { id: 'evc-5', sourceType: 'SAFETY CLUSTER', title: 'Line 2 Pump Area Leakages', metric: '8 observations', relevance: 'MEDIUM', details: 'Frequent lubrication oil spills logged post-maintenance.', entityTag: 'P-204', entityType: 'equipment' },
      { id: 'evc-6', sourceType: 'QUALITY RECORD', title: 'PrimeChem Additive Moisture', metric: '2.1× Apex variability', relevance: 'HIGH', details: 'Moisture peaks correlate with Product X concentration failures.', entityTag: 's-3', entityType: 'supplier' },
      { id: 'evc-7', sourceType: 'INVENTORY RECORD', title: 'RM-14 Supply Tightness', metric: '2.3 days coverage remaining', relevance: 'HIGH', details: 'Purchase order PO-2026-8801 is delayed.', entityTag: 'RM-14', entityType: 'material' }
    ],
    findings: [
      {
        type: 'FACT',
        title: 'Batch B2407 Heating Extension',
        details: 'Batch B2407 reactor heating cycle took 125 minutes, exceeding the expected 84 minutes.',
        evidenceText: 'Historical batch logging confirms a 41-minute delay during heating stage.',
        confidence: 100,
        sources: ['Batch Log', 'R-201 Thermal Sensors'],
        entityTag: 'B2407',
        entityType: 'batch'
      },
      {
        type: 'FACT',
        title: 'Depressed Steam Header Pressure',
        details: 'Steam header pressure averaged 3.2 bar during B2407 heating stage, significantly below the 4.1 bar operating baseline.',
        evidenceText: 'Utility SCADA records showed steam header pressure depressed to 3.2 bar for 90 minutes.',
        confidence: 100,
        sources: ['Utilities Historian B-101'],
        entityTag: 'B-101',
        entityType: 'equipment'
      },
      {
        type: 'CORRELATION',
        title: 'Steam Pressure Drop vs Heating Delay',
        details: 'The drop in main steam-header pressure directly matches the extended temperature ramp rate. High steam demand from Line 3 was active simultaneously.',
        evidenceText: 'R-201 temperature ramp rate dropped to 0.48°C/min coinciding with the steam pressure dip.',
        confidence: 91,
        sources: ['Process Historian Correlation Engine'],
        entityTag: 'R-201',
        entityType: 'equipment'
      },
      {
        type: 'HYPOTHESIS',
        title: 'Steam Trap ST-14 Malfunction',
        details: 'The steam pressure drop pattern matches two historical events associated with bypass leakage at Steam Trap ST-14, which failed open.',
        evidenceText: '88% wave-signature match to the Steam Trap ST-14 failure event on May 18, 2026.',
        confidence: 78,
        sources: ['Plant Memory Search System'],
        entityTag: 'ST-14',
        entityType: 'equipment'
      },
      {
        type: 'HYPOTHESIS',
        title: 'P-204 Drive-End Bearing Degradation',
        details: 'P-204 current vibration frequency spectrum shows a rising 18% mechanical excitation trend. The telemetry pattern shares 87% similarity with the Aug 2025 bearing seizure.',
        evidenceText: 'Accelerated vibration peak matching roller bearing friction signatures.',
        confidence: 87,
        sources: ['Vibration Spectrum Neural Matcher'],
        entityTag: 'P-204',
        entityType: 'equipment'
      },
      {
        type: 'CORRELATION',
        title: 'PrimeChem Moisture vs Product X Impurities',
        details: 'Material supplied by PrimeChem Industries shows 2.1× higher moisture variation, corresponding directly with peaks in Product X concentration deviation.',
        evidenceText: 'Batches using PrimeChem raw materials average 13.8% concentration deviation vs 4.2% for Apex.',
        confidence: 84,
        sources: ['COA Quality logs', 'Laboratory analytical sheets']
      },
      {
        type: 'RECOMMENDATION',
        title: 'Execute Priority Field Inspections',
        details: '1. Inspect Steam Trap ST-14; 2. Inspect the P-204 drive-end bearing; 3. Run comparative trial using Apex Additives material exclusively; 4. Escalate delayed RM-14 purchase order PO-2026-8801.',
        evidenceText: 'Combined operational logic to address critical safety, quality, and supply continuity threats.',
        confidence: 95,
        sources: ['Decision Matrix System']
      }
    ]
  }
];

// Seed Notifications
export const initialNotifications: Notification[] = [
  { id: 'notif-1', type: 'CRITICAL', title: 'RM-14 Production Coverage Critical', description: 'Inventory coverage at 2.3 days, below supplier lead time of 6.2 days.', timestamp: new Date().toISOString(), isRead: false, entityTag: 'RM-14', entityPage: 'supply' },
  { id: 'notif-2', type: 'ATTENTION', title: 'P-204 Vibration Trend Elevated', description: 'Vibration 18% above baseline. 87% similarity to historical bearing failure.', timestamp: new Date(Date.now() - 3600000).toISOString(), isRead: false, entityTag: 'P-204', entityPage: 'equipment' },
  { id: 'notif-3', type: 'AI_FINDING', title: 'Supplier Quality Correlation Detected', description: 'PrimeChem batches show 2.1x higher moisture variability correlating with Product X deviation.', timestamp: new Date(Date.now() - 7200000).toISOString(), isRead: false, entityTag: 's-3', entityPage: 'quality' },
  { id: 'notif-4', type: 'ACTION_DUE', title: 'Safety Action SA-204 Overdue', description: 'Safety observation requires investigation. 2 days overdue.', timestamp: new Date(Date.now() - 86400000).toISOString(), isRead: false, entityPage: 'safety' },
  { id: 'notif-5', type: 'INFO', title: 'Shift B Handover Pending', description: 'Shift B handover report requires review and approval.', timestamp: new Date(Date.now() - 1800000).toISOString(), isRead: true, entityPage: 'timeline' }
];

// Seed Shift Handover
export const initialShiftHandover: ShiftHandover = {
  id: 'handover-1',
  shift: 'SHIFT B',
  date: new Date().toISOString().split('T')[0],
  startTime: '14:00',
  endTime: '22:00',
  production: {
    achieved: 182,
    target: 200,
    loss: 18
  },
  primaryLoss: {
    line: 'Line 2',
    downtime: 47,
    equipment: 'P-204',
    event: 'High vibration alarm at 18:42',
    restartTime: '19:36'
  },
  pendingAction: 'Bearing inspection',
  safetyNotes: 'Oil leakage near P-204 reported. Status: Open.',
  inventoryNotes: 'RM-14: 1.8 days coverage',
  priorities: [
    'Monitor P-204 vibration',
    'Inspect drive-end bearing',
    'Confirm RM-14 delivery',
    'Close oil-leak safety observation'
  ],
  engineerNotes: '',
  status: 'DRAFT',
  createdBy: 'Vikram Patel'
};

// Seed Audit Log
export const initialAuditLog: AuditLogEntry[] = [
  { id: 'audit-1', timestamp: new Date().toISOString(), user: 'System', action: 'AI Recommendation Generated', details: 'Investigation INV-2041', entityType: 'Investigation', entityId: 'inv-l2-production-loss' },
  { id: 'audit-2', timestamp: new Date(Date.now() - 3600000).toISOString(), user: 'Rahul Sharma', action: 'Work Order Updated', details: 'WO-24071 status changed to IN PROGRESS', entityType: 'WorkOrder', entityId: 'wo-24071' },
  { id: 'audit-3', timestamp: new Date(Date.now() - 7200000).toISOString(), user: 'Amit Patil', action: 'Safety Observation Created', details: 'SO-24018 created for Line 2 Pump Area', entityType: 'SafetyObservation', entityId: 'safety-l2-leak-0' }
];

// ==========================================
// 3. REACT STATE MANAGEMENT (SIMULATED DB)
// ==========================================
export class StorageService {
  private static listeners: (() => void)[] = [];
  private static hydrated = false;

  public static state = {
    plant: initialPlant,
    lines: initialLines,
    equipment: initialEquipment,
    batches: initialBatches,
    suppliers: initialSuppliers,
    materials: initialMaterials,
    pos: initialPOs,
    events: initialPlantEvents,
    safetyObservations: initialSafetyObservations,
    workOrders: initialWorkOrders,
    maintenanceEvents: initialMaintenanceEvents,
    qualityDeviations: initialQualityDeviations,
    documents: initialDocuments,
    memory: initialPlantMemory,
    investigations: initialInvestigations,
    notifications: initialNotifications,
    shiftHandover: initialShiftHandover,
    auditLog: initialAuditLog,
    role: 'CEO / Executive'
  };

  public static subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private static notify() {
    this.listeners.forEach(listener => listener());
  }

  public static setRole(role: string) {
    this.state.role = role;
    this.notify();
  }

  public static async initialize() {
    if (this.hydrated) return;
    this.hydrated = true;

    try {
      const [
        plant,
        equipment,
        batches,
        suppliers,
        materials,
        events,
        safetyObservations,
        workOrders,
        maintenanceEvents,
        qualityDeviations,
        documents,
        memory,
        investigations,
        notifications,
        shiftHandover,
        auditLog
      ] = await Promise.all([
        apiRequest<Plant>('/plant'),
        apiRequest<Equipment[]>('/equipment'),
        apiRequest<Batch[]>('/batches?limit=200&offset=0'),
        apiRequest<Supplier[]>('/suppliers'),
        apiRequest<Material[]>('/materials'),
        apiRequest<PlantEvent[]>('/timeline'),
        apiRequest<SafetyObservation[]>('/safety/observations'),
        apiRequest<WorkOrder[]>('/work-orders'),
        apiRequest<any[]>('/maintenance/events'),
        apiRequest<any[]>('/quality/deviations'),
        apiRequest<Document[]>('/documents'),
        apiRequest<PlantMemoryEntry[]>('/plant-memory'),
        apiRequest<Investigation[]>('/investigations'),
        apiRequest<Notification[]>('/notifications'),
        apiRequest<ShiftHandover>('/shift-handover'),
        apiRequest<AuditLogEntry[]>('/audit-log')
      ]);

      this.state = {
        ...this.state,
        plant,
        equipment,
        batches,
        suppliers,
        materials,
        events,
        safetyObservations,
        workOrders,
        maintenanceEvents,
        qualityDeviations,
        documents,
        memory,
        investigations,
        notifications,
        shiftHandover,
        auditLog,
        role: this.state.role
      };
      this.notify();
    } catch (error) {
      console.warn('StorageService initialize fallback to seeded data:', error);
    }
  }

  public static addSafetyObservation(obs: Omit<SafetyObservation, 'id' | 'timestamp' | 'status'>) {
    const newObs: SafetyObservation = {
      ...obs,
      id: `safety-custom-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'REQUIRES INVESTIGATION'
    };
    this.state.safetyObservations = [newObs, ...this.state.safetyObservations];
    
    const newEvent: PlantEvent = {
      id: `ev-safety-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('en-US', {hour12: false}).substring(0, 5),
      category: 'SAFETY',
      severity: newObs.riskRating === 'HIGH' ? 'CRITICAL' : 'WARNING',
      title: `EHS Observation: ${newObs.type}`,
      description: newObs.description,
      entityTag: newObs.equipmentTag
    };
    this.state.events = [newEvent, ...this.state.events];
    this.notify();

    void apiRequest<SafetyObservation>('/safety/observations', {
      method: 'POST',
      body: JSON.stringify(obs),
    }).then((created) => {
      this.state.safetyObservations = [created, ...this.state.safetyObservations.filter(s => s.id !== newObs.id)];
      this.notify();
    }).catch((error) => {
      console.warn('Failed to persist safety observation to API:', error);
    });
  }

  public static updateWorkOrderStatus(id: string, status: WorkOrder['status'], updates?: Partial<WorkOrder>) {
    this.state.workOrders = this.state.workOrders.map(wo => {
      if (wo.id === id) {
        const updatedWo = { ...wo, status, ...updates };
        if (status === 'VERIFIED') {
          updatedWo.resolvedDate = new Date().toISOString();
        }
        return updatedWo;
      }
      return wo;
    });

    if (status === 'VERIFIED' && updates && updates.confirmedRootCause) {
      const wo = this.state.workOrders.find(w => w.id === id);
      if (wo) {
        this.addMemoryEntry({
          entityTag: wo.equipmentTag,
          symptom: wo.title,
          operatingCondition: 'Process operations loaded',
          confirmedRootCause: updates.confirmedRootCause,
          actionTaken: updates.actionTaken || 'Completed repair work.',
          resultFeedback: 'Performance restored to historical baseline.',
          verifiedBy: wo.assignedTo,
          isVerified: true
        });
      }
    }
    
    this.notify();

    const apiStatus = status === 'COMPLETED' ? 'IN PROGRESS' : status;
    if (['OPEN', 'IN PROGRESS', 'VERIFIED'].includes(apiStatus)) {
      void apiRequest<WorkOrder>(`/work-orders/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: apiStatus, ...(updates || {}) }),
      }).then((serverOrder) => {
        this.state.workOrders = this.state.workOrders.map(wo => wo.id === id ? ({ ...wo, ...serverOrder } as WorkOrder) : wo);
        this.notify();
      }).catch((error) => {
        console.warn('Failed to persist work order update to API:', error);
      });
    }
  }

  public static addMemoryEntry(entry: Omit<PlantMemoryEntry, 'id' | 'verifiedDate'>) {
    const newMem: PlantMemoryEntry = {
      ...entry,
      id: `mem-usr-${Date.now()}`,
      verifiedDate: new Date().toISOString().split('T')[0],
      title: entry.title || entry.symptom,
      description: entry.description || entry.confirmedRootCause,
      category: entry.category || 'EQUIPMENT',
      confidence: entry.confidence || 90,
      createdDate: new Date().toISOString().split('T')[0]
    };
    this.state.memory = [newMem, ...this.state.memory];
    this.notify();

    void apiRequest<PlantMemoryEntry>('/plant-memory', {
      method: 'POST',
      body: JSON.stringify({
        entityTag: entry.entityTag,
        symptom: entry.symptom,
        operatingCondition: entry.operatingCondition,
        confirmedRootCause: entry.confirmedRootCause,
        actionTaken: entry.actionTaken,
        verifiedBy: entry.verifiedBy,
      }),
    }).then((serverEntry) => {
      this.state.memory = [serverEntry, ...this.state.memory.filter(m => m.id !== newMem.id)];
      this.notify();
    }).catch((error) => {
      console.warn('Failed to persist plant memory entry to API:', error);
    });
  }

  public static runScenario(consumptionIncrease: number, poDelayDays: number) {
    const baseConsumption = DEMO_METRICS.RM14_CONSUMPTION;
    const finalConsumption = baseConsumption * (1 + consumptionIncrease / 100);
    const stock = DEMO_METRICS.RM14_STOCK;
    
    const coverage = stock / finalConsumption;
    
    this.state.materials = this.state.materials.map(m => {
      if (m.code === 'RM-14') {
        return {
          ...m,
          dailyConsumption: finalConsumption,
          coverageDays: parseFloat(coverage.toFixed(1))
        };
      }
      return m;
    });

    const poDueDate = new Date('2026-07-06');
    const finalPoDate = new Date(poDueDate.getTime() + poDelayDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    this.state.pos = this.state.pos.map(po => {
      if (po.materialCode === 'RM-14') {
        return {
          ...po,
          dueDate: finalPoDate
        };
      }
      return po;
    });

    this.notify();
  }

  public static addInvestigation(query: string) {
    const isP204 = query.toLowerCase().includes('p-204') || query.toLowerCase().includes('pump');
    const isQualityX = query.toLowerCase().includes('quality') || query.toLowerCase().includes('product x');
    
    let summary = 'Reviewing system parameters. PLANTBRAIN scan complete...';
    let findings: Investigation['findings'] = [];
    let evidence: EvidenceCard[] = [];

    if (isP204) {
      summary = `P-204 Reactor Feed Pump exhibits high mechanical stress. Vibration has reached 7.2 mm/s (18% above 30-day baseline) at the drive-end bearing. Speed is 182 RPM and current drawing is 48.2 A. Operational patterns show 87% similarity to an imminent drive-side bearing failure.`;
      findings = [
        { type: 'FACT', title: 'Vibration Spike', details: 'Vibration is measured at 7.2 mm/s, exceeding safety parameter limits.', evidenceText: 'Sensor continuous monitoring trend confirms elevation.', confidence: 100, sources: ['P-204 Accelerometer Sensor'], entityTag: 'P-204', entityType: 'equipment' },
        { type: 'HYPOTHESIS', title: 'Drive bearing cage wear', details: 'Pattern matches 87% with the August 2025 bearing seizure.', evidenceText: 'Vibration frequency spectra peaks match rolling friction degradation.', confidence: 87, sources: ['AI Diagnostic Models'], entityTag: 'P-204', entityType: 'equipment' }
      ];
      evidence = [
        { id: `ev-new-${Date.now()}-1`, sourceType: 'EQUIPMENT TREND', title: 'P-204 Vibration Spark', metric: '7.2 mm/s (critical)', relevance: 'HIGH', details: 'Continuous elevation over 7 days.', entityTag: 'P-204', entityType: 'equipment' },
        { id: `ev-new-${Date.now()}-2`, sourceType: 'MAINTENANCE EVENT', title: 'August 2025 Bearing Failure', metric: '87% Waveform Similarity', relevance: 'HIGH', details: 'Bearing seized due to lubrication depletion.', entityTag: 'P-204', entityType: 'equipment' }
      ];
    } else if (isQualityX) {
      summary = `Product X concentration variation has increased, reaching a peak rejection threat context. Cross-referencing batch logs with Certificate of Analysis (COA) records reveals that raw materials supplied by PrimeChem Industries have 2.1× higher moisture variance, resulting in correlation with deviations.`;
      findings = [
        { type: 'CORRELATION', title: 'PrimeChem Moisture vs Dev', details: 'Use of PrimeChem additives correlates with concentration deviation averages of 13.8%.', evidenceText: 'Moisture content spikes on COAs match low synthesis stability days.', confidence: 84, sources: ['Batch Records', 'Supplier COA Logs'] }
      ];
      evidence = [
        { id: `ev-new-${Date.now()}-3`, sourceType: 'QUALITY RECORD', title: 'PrimeChem batches deviation', metric: 'Average 13.8% dev', relevance: 'HIGH', details: 'Apex Additives average remains at 4.2%.' }
      ];
    } else {
      summary = initialInvestigations[0].executiveSummary;
      findings = initialInvestigations[0].findings;
      evidence = initialInvestigations[0].evidenceChain;
    }

    const newInv: Investigation = {
      id: `inv-${Date.now()}`,
      timestamp: new Date().toISOString(),
      query,
      status: 'COMPLETED',
      progress: 100,
      executiveSummary: summary,
      findings,
      evidenceChain: evidence
    };

    this.state.investigations = [newInv, ...this.state.investigations];
    this.notify();

    void apiRequest<Investigation>('/investigations', {
      method: 'POST',
      body: JSON.stringify({ query }),
    }).then((serverInv) => {
      this.state.investigations = [serverInv, ...this.state.investigations.filter(inv => inv.id !== newInv.id)];
      this.notify();
    }).catch((error) => {
      console.warn('Failed to persist investigation to API:', error);
    });

    return newInv;
  }

  public static acknowledgeNotification(id: string) {
    this.state.notifications = this.state.notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    );
    this.notify();
    void apiRequest<{ acknowledged: boolean }>(`/notifications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({}),
    }).catch((error) => {
      console.warn('Failed to acknowledge notification via API:', error);
    });
  }

  public static updateShiftHandover(updates: Partial<ShiftHandover>) {
    this.state.shiftHandover = { ...this.state.shiftHandover, ...updates };
    this.notify();
    void apiRequest<ShiftHandover>('/shift-handover', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }).then((serverHandover) => {
      this.state.shiftHandover = serverHandover;
      this.notify();
    }).catch((error) => {
      console.warn('Failed to update shift handover via API:', error);
    });
  }

  public static approveShiftHandover(approvedBy: string) {
    this.state.shiftHandover = {
      ...this.state.shiftHandover,
      status: 'APPROVED',
      approvedBy,
      approvedAt: new Date().toISOString()
    };
    this.notify();
    void apiRequest<ShiftHandover>('/shift-handover/approve', {
      method: 'POST',
      body: JSON.stringify({ approvedBy }),
    }).then((serverHandover) => {
      this.state.shiftHandover = serverHandover;
      this.notify();
    }).catch((error) => {
      console.warn('Failed to approve shift handover via API:', error);
    });
  }
}
