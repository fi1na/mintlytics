export type Severity = "critical" | "warning" | "info";
export type IncidentStatus = "OPEN" | "ACKNOWLEDGED" | "RESOLVED" | "ESCALATED";

export interface Anomaly {
  id: string;
  service: string;
  message: string;
  severity: Severity;
  time: string;
  tags: string[];
  type: string;
  status: IncidentStatus;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  notes?: string;
  escalationLevel?: number;
}

export interface ServiceHealth {
  name: string;
  env: string;
  health: number;
  anomalies: number;
  latency: string;
  icon: string;
  color: string;
  isCritical: boolean;
}

export const MOCK_ANOMALIES: Anomaly[] = [
  {
    id: "1",
    service: "order-service",
    message: "Heap usage at 94% — GC overhead limit exceeded",
    severity: "critical",
    time: "12:04:11",
    tags: ["oom", "prod"],
    type: "OOM",
    status: "OPEN",
    escalationLevel: 0,
  },
  {
    id: "2",
    service: "auth-service",
    message: "JWT validation failures spiked — 312 errors in 60s",
    severity: "critical",
    time: "12:03:44",
    tags: ["auth", "spike"],
    type: "Auth",
    status: "ACKNOWLEDGED",
    acknowledgedBy: "Alice Kumar",
    acknowledgedAt: "12:10:00",
    escalationLevel: 0,
  },
  {
    id: "3",
    service: "payment-service",
    message: "DB connection pool exhausted — 0 idle connections",
    severity: "critical",
    time: "12:02:58",
    tags: ["db", "pool"],
    type: "DB pool",
    status: "ESCALATED",
    escalationLevel: 1,
  },
  {
    id: "4",
    service: "inventory-svc",
    message: "Response time p95 = 4.1s — SLA breach threshold 2s",
    severity: "warning",
    time: "12:01:30",
    tags: ["latency", "sla"],
    type: "Latency",
    status: "OPEN",
    escalationLevel: 0,
  },
  {
    id: "5",
    service: "auth-service",
    message: "Rate limiter triggered — 429s issued to 18 unique IPs",
    severity: "warning",
    time: "12:00:55",
    tags: ["rate-limit", "ddos"],
    type: "Rate limit",
    status: "RESOLVED",
    resolvedBy: "Bob Sharma",
    resolvedAt: "12:30:00",
  },
  {
    id: "6",
    service: "api-gateway",
    message: "Upstream p99 latency = 2.8s — threshold 1.0s breached",
    severity: "warning",
    time: "12:00:33",
    tags: ["latency", "gateway"],
    type: "Latency",
    status: "OPEN",
    escalationLevel: 0,
  },
  {
    id: "7",
    service: "order-service",
    message: "Circuit breaker OPEN — downstream failure rate at 68%",
    severity: "critical",
    time: "11:58:12",
    tags: ["circuit-open", "prod"],
    type: "OOM",
    status: "OPEN",
    escalationLevel: 0,
  },
  {
    id: "8",
    service: "search-service",
    message: "Elasticsearch cluster YELLOW — 2 unassigned shards",
    severity: "info",
    time: "11:55:40",
    tags: ["elastic", "search"],
    type: "DB pool",
    status: "OPEN",
    escalationLevel: 0,
  },
];

export const MOCK_SERVICES: ServiceHealth[] = [
  {
    name: "order-service",
    env: "production",
    health: 92,
    anomalies: 4,
    latency: "88ms",
    icon: "🛒",
    color: "#7c3aed",
    isCritical: true,
  },
  {
    name: "auth-service",
    env: "production",
    health: 99,
    anomalies: 1,
    latency: "22ms",
    icon: "🔒",
    color: "#16a34a",
    isCritical: false,
  },
  {
    name: "payment-service",
    env: "production",
    health: 85,
    anomalies: 3,
    latency: "145ms",
    icon: "💳",
    color: "#d97706",
    isCritical: false,
  },
  {
    name: "inventory-svc",
    env: "production",
    health: 74,
    anomalies: 5,
    latency: "201ms",
    icon: "📦",
    color: "#dc2626",
    isCritical: true,
  },
  {
    name: "api-gateway",
    env: "production",
    health: 97,
    anomalies: 2,
    latency: "12ms",
    icon: "🌐",
    color: "#2563eb",
    isCritical: false,
  },
  {
    name: "search-service",
    env: "production",
    health: 91,
    anomalies: 1,
    latency: "67ms",
    icon: "🔍",
    color: "#0369a1",
    isCritical: false,
  },
];

export const CHART_DATA = [
  { hour: "00", critical: 2, warning: 2 },
  { hour: "02", critical: 3, warning: 4 },
  { hour: "04", critical: 1, warning: 2 },
  { hour: "06", critical: 5, warning: 6 },
  { hour: "08", critical: 8, warning: 10 },
  { hour: "10", critical: 9, warning: 13 },
  { hour: "12", critical: 14, warning: 21 },
  { hour: "14", critical: 11, warning: 17 },
  { hour: "16", critical: 18, warning: 23 },
  { hour: "18", critical: 15, warning: 23 },
  { hour: "20", critical: 12, warning: 17 },
  { hour: "now", critical: 22, warning: 30 },
];

export const TYPE_DATA = [
  { name: "Latency spike", val: 88, color: "#7c3aed" },
  { name: "OOM / heap", val: 52, color: "#dc2626" },
  { name: "Rate limit", val: 68, color: "#2563eb" },
  { name: "DB pool full", val: 41, color: "#0369a1" },
  { name: "Timeout", val: 29, color: "#16a34a" },
  { name: "Auth / TLS", val: 34, color: "#d97706" },
];
