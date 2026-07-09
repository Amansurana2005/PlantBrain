import { Router, Request, Response } from 'express';
import { dataService } from '../services/PlantDataService.js';

export const apiRouter = Router();

/** Safe param extraction */
function param(req: Request, key: string): string {
  return String((req.params as Record<string, string>)[key] || '');
}

/** Safe query extraction */
function qry(req: Request, key: string, defaultVal = ''): string {
  const val = req.query[key];
  if (typeof val === 'string') return val;
  if (Array.isArray(val) && val.length > 0) return String(val[0]);
  return defaultVal;
}

function intQry(req: Request, key: string, fallback: number, min: number, max: number): number | null {
  const raw = qry(req, key, String(fallback));
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) return null;
  if (parsed < min || parsed > max) return null;
  return parsed;
}

function requiredStr(val: unknown): string | null {
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

const WORK_ORDER_STATUSES = new Set(['OPEN', 'IN PROGRESS', 'VERIFIED']);
const WORK_ORDER_PRIORITIES = new Set(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);
const SAFETY_RISK_RATINGS = new Set(['LOW', 'MEDIUM', 'HIGH']);

apiRouter.get('/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'plantbrain-api',
    },
  });
});

// ===== SUMMARY & PLANT =====
apiRouter.get('/summary', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.getSummary() });
});

apiRouter.get('/plant', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.plant });
});

// ===== EQUIPMENT =====
apiRouter.get('/equipment', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.equipment });
});

apiRouter.get('/equipment/:id', (req: Request, res: Response) => {
  const id = param(req, 'id');
  const eq = dataService.equipment.find(e => e.id === id || e.tag === id.toUpperCase());
  if (!eq) return res.status(404).json({ success: false, error: 'Equipment not found' });
  res.json({ success: true, data: eq });
});

// ===== BATCHES =====
apiRouter.get('/batches', (req: Request, res: Response) => {
  const limit = intQry(req, 'limit', 50, 1, 200);
  const offset = intQry(req, 'offset', 0, 0, 100000);
  if (limit === null || offset === null) {
    return res.status(400).json({
      success: false,
      error: 'Invalid pagination. limit must be 1-200 and offset must be >= 0.',
    });
  }

  const product = qry(req, 'product');
  let filtered = dataService.batches;
  if (product) filtered = filtered.filter(b => b.productName.toLowerCase().includes(product.toLowerCase()));
  const data = filtered.slice(offset, offset + limit);
  res.json({ success: true, data, pagination: { total: filtered.length, limit, offset } });
});

apiRouter.get('/batches/:id', (req: Request, res: Response) => {
  const id = param(req, 'id');
  const batch = dataService.batches.find(b => b.id === id || b.code === id.toUpperCase());
  if (!batch) return res.status(404).json({ success: false, error: 'Batch not found' });
  res.json({ success: true, data: batch });
});

apiRouter.get('/batches/:id1/compare/:id2', (req: Request, res: Response) => {
  const id1 = param(req, 'id1');
  const id2 = param(req, 'id2');
  const b1 = dataService.batches.find(b => b.id === id1 || b.code === id1.toUpperCase());
  const b2 = dataService.batches.find(b => b.id === id2 || b.code === id2.toUpperCase());
  if (!b1 || !b2) return res.status(404).json({ success: false, error: 'One or both batches not found' });
  res.json({ success: true, data: { batch1: b1, batch2: b2 } });
});

// ===== SUPPLIERS =====
apiRouter.get('/suppliers', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.suppliers });
});

apiRouter.get('/suppliers/compare/:id1/:id2', (req: Request, res: Response) => {
  const s1 = dataService.suppliers.find(s => s.id === param(req, 'id1'));
  const s2 = dataService.suppliers.find(s => s.id === param(req, 'id2'));
  if (!s1 || !s2) return res.status(404).json({ success: false, error: 'Supplier not found' });
  res.json({ success: true, data: { supplier1: s1, supplier2: s2 } });
});

apiRouter.get('/suppliers/:id', (req: Request, res: Response) => {
  const sup = dataService.suppliers.find(s => s.id === param(req, 'id'));
  if (!sup) return res.status(404).json({ success: false, error: 'Supplier not found' });
  res.json({ success: true, data: sup });
});

// ===== MATERIALS =====
apiRouter.get('/materials', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.materials });
});

apiRouter.get('/materials/:code', (req: Request, res: Response) => {
  const code = param(req, 'code').toUpperCase();
  const mat = dataService.materials.find(m => m.code === code);
  if (!mat) return res.status(404).json({ success: false, error: 'Material not found' });
  res.json({ success: true, data: mat });
});

apiRouter.get('/inventory/risks', (_req: Request, res: Response) => {
  const risks = dataService.materials
    .filter(m => m.coverageDays < m.minBufferDays)
    .map(m => ({ material: m.code, name: m.name, stock: m.stockLevel, coverageDays: m.coverageDays, minBufferDays: m.minBufferDays, risk: 'CRITICAL' }));
  res.json({ success: true, data: risks });
});

// ===== TIMELINE =====
apiRouter.get('/timeline', (req: Request, res: Response) => {
  let events = [...dataService.events];
  const category = qry(req, 'category');
  const severity = qry(req, 'severity');
  const search = qry(req, 'search');
  if (category && category !== 'ALL') events = events.filter(e => e.category === category);
  if (severity && severity !== 'ALL') events = events.filter(e => e.severity === severity);
  if (search) events = events.filter(e => e.title.toLowerCase().includes(search.toLowerCase()) || e.description.toLowerCase().includes(search.toLowerCase()));
  res.json({ success: true, data: events });
});

// ===== SAFETY =====
apiRouter.get('/safety/observations', (req: Request, res: Response) => {
  let obs = [...dataService.safetyObservations];
  const status = qry(req, 'status');
  const risk = qry(req, 'risk');
  if (status) obs = obs.filter(o => o.status === status);
  if (risk) obs = obs.filter(o => o.riskRating === risk);
  res.json({ success: true, data: obs });
});

apiRouter.post('/safety/observations', (req: Request, res: Response) => {
  const type = requiredStr(req.body.type);
  const location = requiredStr(req.body.location);
  const description = requiredStr(req.body.description);
  const consequence = requiredStr(req.body.consequence) || 'Not provided';
  const reportedBy = requiredStr(req.body.reportedBy) || 'Operator';
  const riskRating = requiredStr(req.body.riskRating)?.toUpperCase() || 'MEDIUM';
  const equipmentTag = requiredStr(req.body.equipmentTag) || undefined;

  if (!type || !location || !description) {
    return res.status(400).json({ success: false, error: 'Missing required fields: type, location, description' });
  }
  if (!SAFETY_RISK_RATINGS.has(riskRating)) {
    return res.status(400).json({ success: false, error: 'Invalid riskRating. Use LOW, MEDIUM, or HIGH.' });
  }

  const newObs = dataService.addSafetyObservation({ type, location, description, consequence, reportedBy, riskRating, equipmentTag });
  res.status(201).json({ success: true, data: newObs });
});

// ===== WORK ORDERS =====
apiRouter.get('/work-orders', (req: Request, res: Response) => {
  let orders = [...dataService.workOrders];
  const status = qry(req, 'status');
  const priority = qry(req, 'priority');
  if (status) orders = orders.filter(o => o.status === status);
  if (priority) orders = orders.filter(o => o.priority === priority);
  res.json({ success: true, data: orders });
});

apiRouter.post('/work-orders', (req: Request, res: Response) => {
  const equipmentTag = requiredStr(req.body.equipmentTag);
  const title = requiredStr(req.body.title);
  const description = requiredStr(req.body.description) || 'No description provided';
  const priority = (requiredStr(req.body.priority) || 'MEDIUM').toUpperCase();
  const assignedTo = requiredStr(req.body.assignedTo) || 'Unassigned';

  if (!equipmentTag || !title) return res.status(400).json({ success: false, error: 'Missing equipmentTag or title' });
  if (!WORK_ORDER_PRIORITIES.has(priority)) {
    return res.status(400).json({ success: false, error: 'Invalid priority. Use LOW, MEDIUM, HIGH, or CRITICAL.' });
  }

  const newWO = {
    id: `wo-${Date.now()}`, code: `WO-${Date.now().toString().slice(-5)}`,
    equipmentTag, title, description, priority,
    status: 'OPEN' as const, assignedTo,
    createdDate: new Date().toISOString()
  };
  dataService.workOrders = [newWO as any, ...dataService.workOrders];
  res.status(201).json({ success: true, data: newWO });
});

apiRouter.patch('/work-orders/:id', (req: Request, res: Response) => {
  const id = param(req, 'id');
  const status = requiredStr(req.body.status)?.toUpperCase();
  if (!status || !WORK_ORDER_STATUSES.has(status)) {
    return res.status(400).json({ success: false, error: 'Invalid status. Use OPEN, IN PROGRESS, or VERIFIED.' });
  }
  const updated = dataService.updateWorkOrder(id, status, req.body);
  if (!updated) return res.status(404).json({ success: false, error: 'Work order not found' });
  res.json({ success: true, data: updated });
});

// ===== PLANT MEMORY =====
apiRouter.get('/plant-memory', (req: Request, res: Response) => {
  let mem = [...dataService.memory];
  const search = qry(req, 'search');
  const category = qry(req, 'category');
  if (search) mem = mem.filter(m => (m.title && m.title.toLowerCase().includes(search.toLowerCase())) || m.entityTag.toLowerCase().includes(search.toLowerCase()) || m.confirmedRootCause.toLowerCase().includes(search.toLowerCase()));
  if (category && category !== 'all') mem = mem.filter(m => m.category === category);
  res.json({ success: true, data: mem });
});

apiRouter.post('/plant-memory', (req: Request, res: Response) => {
  const entityTag = requiredStr(req.body.entityTag);
  const symptom = requiredStr(req.body.symptom) || 'Not provided';
  const operatingCondition = requiredStr(req.body.operatingCondition) || 'Not provided';
  const confirmedRootCause = requiredStr(req.body.confirmedRootCause);
  const actionTaken = requiredStr(req.body.actionTaken) || 'Not provided';
  const verifiedBy = requiredStr(req.body.verifiedBy) || 'System';

  if (!entityTag || !confirmedRootCause) return res.status(400).json({ success: false, error: 'Missing entityTag or confirmedRootCause' });
  const entry = dataService.addMemoryEntry({ entityTag, symptom, operatingCondition, confirmedRootCause, actionTaken, verifiedBy, isVerified: true });
  res.status(201).json({ success: true, data: entry });
});

apiRouter.get('/plant-memory/search', (req: Request, res: Response) => {
  const q = qry(req, 'q').toLowerCase();
  if (!q.trim()) {
    return res.status(400).json({ success: false, error: 'Missing q query parameter' });
  }
  const results = dataService.memory.filter(m => m.entityTag.toLowerCase().includes(q) || (m.title && m.title.toLowerCase().includes(q)) || m.confirmedRootCause.toLowerCase().includes(q));
  res.json({ success: true, data: results.slice(0, 20) });
});

// ===== INVESTIGATIONS / COPILOT =====
apiRouter.get('/investigations', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.investigations });
});

apiRouter.get('/investigations/:id', (req: Request, res: Response) => {
  const inv = dataService.investigations.find(i => i.id === param(req, 'id'));
  if (!inv) return res.status(404).json({ success: false, error: 'Investigation not found' });
  res.json({ success: true, data: inv });
});

apiRouter.post('/investigations', (req: Request, res: Response) => {
  const query = requiredStr(req.body.query);
  if (!query) return res.status(400).json({ success: false, error: 'Missing query' });
  res.status(201).json({ success: true, data: dataService.addInvestigation(query) });
});

apiRouter.post('/copilot/query', (req: Request, res: Response) => {
  const query = requiredStr(req.body.query);
  if (!query) return res.status(400).json({ success: false, error: 'Missing query' });
  res.json({ success: true, data: dataService.getInvestigationEngine(query) });
});

// ===== REPORTS =====
apiRouter.get('/reports/morning', (_req: Request, res: Response) => {
  res.json({ success: true, data: {
    title: 'PLANTBRAIN MORNING INTELLIGENCE',
    plant: dataService.plant.name,
    date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    production: { achievement: 88.3, target: '500.0 MT', actual: '441.5 MT', gap: '-11.7%' },
    batchDelay: { batch: 'B2407', delay: '+74 min', heating: '+41 min', transfer: '+25 min' },
    equipment: { tag: 'P-204', vibration: '7.2 mm/s', baseline: '5.8 mm/s', similarity: '87%' },
    safety: { leakCount: 8, pattern: 'Maintenance temporal cluster', confidence: '72%' },
    quality: { primeChemDeviation: '13.8%', apexDeviation: '4.2%', moistureVariance: '2.1x' },
    supply: { rm14Coverage: '2.3 days', leadTime: '6.2 days', riskWindow: '3 days' },
    priorities: ['Escalate RM-14 purchase order', 'Authorize P-204 bearing inspection', 'Investigate steam system performance', 'Review Line 2 pump seal procedures', 'Schedule raw material comparison trial']
  }});
});

apiRouter.get('/reports/daily-production', (_req: Request, res: Response) => {
  res.json({ success: true, data: { totalBatches: dataService.batches.length, totalEquipment: dataService.equipment.length, date: new Date().toISOString().split('T')[0] } });
});

// ===== NOTIFICATIONS =====
apiRouter.get('/notifications', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.notifications });
});

apiRouter.patch('/notifications/:id', (req: Request, res: Response) => {
  dataService.acknowledgeNotification(param(req, 'id'));
  res.json({ success: true, data: { acknowledged: true } });
});

// ===== SHIFT HANDOVER =====
apiRouter.get('/shift-handover', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.shiftHandover });
});

apiRouter.patch('/shift-handover', (req: Request, res: Response) => {
  res.json({ success: true, data: dataService.updateShiftHandover(req.body) });
});

apiRouter.post('/shift-handover/approve', (req: Request, res: Response) => {
  const approvedBy = requiredStr(req.body.approvedBy) || 'Supervisor';
  res.json({ success: true, data: dataService.approveShiftHandover(approvedBy) });
});

// ===== DOCUMENTS =====
apiRouter.get('/documents', (req: Request, res: Response) => {
  let docs = [...dataService.documents];
  const type = qry(req, 'type');
  const search = qry(req, 'search');
  if (type && type !== 'all') docs = docs.filter(d => d.type === type);
  if (search) docs = docs.filter(d => d.title.toLowerCase().includes(search.toLowerCase()) || d.code.toLowerCase().includes(search.toLowerCase()));
  res.json({ success: true, data: docs });
});

// ===== AUDIT LOG =====
apiRouter.get('/audit-log', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.auditLog });
});

// ===== SCENARIO =====
apiRouter.post('/scenario/run', (req: Request, res: Response) => {
  const { consumptionIncrease = 0, poDelayDays = 0 } = req.body;
  const consumptionNum = Number(consumptionIncrease);
  const delayNum = Number(poDelayDays);
  if (!Number.isFinite(consumptionNum) || !Number.isFinite(delayNum)) {
    return res.status(400).json({ success: false, error: 'consumptionIncrease and poDelayDays must be valid numbers' });
  }
  if (consumptionNum < -90 || consumptionNum > 500 || delayNum < 0 || delayNum > 90) {
    return res.status(400).json({ success: false, error: 'consumptionIncrease must be between -90 and 500, poDelayDays between 0 and 90' });
  }

  const adjustedConsumption = 1000 * (1 + consumptionNum / 100);
  const coverage = 2300 / adjustedConsumption;
  const leadTime = 6.2 + delayNum;
  const riskWindow = coverage < leadTime ? 'CRITICAL' : coverage < leadTime * 1.5 ? 'HIGH' : 'MEDIUM';
  res.json({ success: true, data: { consumption: parseFloat(adjustedConsumption.toFixed(0)), coverage: parseFloat(coverage.toFixed(1)), leadTime: parseFloat(leadTime.toFixed(1)), riskWindow } });
});

// ===== QUALITY =====
apiRouter.get('/quality/deviations', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.qualityDeviations });
});

// ===== MAINTENANCE =====
apiRouter.get('/maintenance/events', (_req: Request, res: Response) => {
  res.json({ success: true, data: dataService.maintenanceEvents });
});

// ===== 404 =====
apiRouter.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, error: 'API endpoint not found' });
});
