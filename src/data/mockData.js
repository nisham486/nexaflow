// NEXAFLOW — Mock Data Engine

export const shipments = [
  { id: "SHP-001", origin: "Shanghai", destination: "Los Angeles", lat1: 31.2304, lng1: 121.4737, lat2: 34.0522, lng2: -118.2437, status: "at-risk", priority: "high", eta: "2024-04-02", cargo: "Electronics", value: 2400000, delay: 18, carrier: "Pacific Freight" },
  { id: "SHP-002", origin: "Rotterdam", destination: "New York", lat1: 51.9225, lng1: 4.4792, lat2: 40.7128, lng2: -74.006, status: "on-track", priority: "medium", eta: "2024-04-05", cargo: "Auto Parts", value: 870000, delay: 0, carrier: "Euro Cargo" },
  { id: "SHP-003", origin: "Mumbai", destination: "Dubai", lat1: 19.076, lng1: 72.8777, lat2: 25.2048, lng2: 55.2708, status: "delayed", priority: "high", eta: "2024-04-01", cargo: "Textiles", value: 340000, delay: 36, carrier: "IndoGulf Lines" },
  { id: "SHP-004", origin: "Singapore", destination: "Sydney", lat1: 1.3521, lng1: 103.8198, lat2: -33.8688, lng2: 151.2093, status: "on-track", priority: "low", eta: "2024-04-08", cargo: "Consumer Goods", value: 560000, delay: 0, carrier: "AsiaPac Shipping" },
  { id: "SHP-005", origin: "Hamburg", destination: "Chicago", lat1: 53.5511, lng1: 9.9937, lat2: 41.8781, lng2: -87.6298, status: "critical", priority: "high", eta: "2024-03-31", cargo: "Machinery", value: 3100000, delay: 52, carrier: "TransAtlantic Co" },
  { id: "SHP-006", origin: "Tokyo", destination: "Vancouver", lat1: 35.6762, lng1: 139.6503, lat2: 49.2827, lng2: -123.1207, status: "on-track", priority: "medium", eta: "2024-04-06", cargo: "Semiconductors", value: 5200000, delay: 0, carrier: "Pacific Direct" },
  { id: "SHP-007", origin: "Guangzhou", destination: "London", lat1: 23.1291, lng1: 113.2644, lat2: 51.5074, lng2: -0.1278, status: "at-risk", priority: "medium", eta: "2024-04-04", cargo: "Apparel", value: 680000, delay: 12, carrier: "SinoEuro Freight" },
];

export const suppliers = [
  { id: "SUP-001", name: "TechCore Electronics", country: "China", lat: 22.3964, lng: 114.1095, riskScore: 78, status: "high", delays: 14, disruptions: 3, category: "Electronics" },
  { id: "SUP-002", name: "AutoParts GmbH", country: "Germany", lat: 52.52, lng: 13.405, riskScore: 23, status: "low", delays: 2, disruptions: 0, category: "Auto" },
  { id: "SUP-003", name: "IndoTextile Ltd", country: "India", lat: 28.6139, lng: 77.209, riskScore: 61, status: "medium", delays: 8, disruptions: 2, category: "Textiles" },
  { id: "SUP-004", name: "SemiCon Japan", country: "Japan", lat: 34.6937, lng: 135.5023, riskScore: 18, status: "low", delays: 1, disruptions: 0, category: "Semiconductors" },
  { id: "SUP-005", name: "BrazilAgro SA", country: "Brazil", lat: -23.5505, lng: -46.6333, riskScore: 45, status: "medium", delays: 5, disruptions: 1, category: "Agriculture" },
  { id: "SUP-006", name: "Gulf Petroleum Co", country: "UAE", lat: 24.4539, lng: 54.3773, riskScore: 55, status: "medium", delays: 6, disruptions: 2, category: "Energy" },
  { id: "SUP-007", name: "NordicSteel AB", country: "Sweden", lat: 59.3293, lng: 18.0686, riskScore: 12, status: "low", delays: 0, disruptions: 0, category: "Metals" },
];

export const warehouses = [
  { id: "WH-001", name: "LA Mega Hub", lat: 34.0522, lng: -118.2437, capacity: 10000, current: 8700, stockoutDays: 12, items: ["Electronics", "Semiconductors"] },
  { id: "WH-002", name: "Chicago Central", lat: 41.8781, lng: -87.6298, capacity: 8000, current: 2100, stockoutDays: 3, items: ["Machinery", "Auto Parts"] },
  { id: "WH-003", name: "New York Port", lat: 40.7128, lng: -74.006, capacity: 12000, current: 9800, stockoutDays: 28, items: ["Auto Parts", "Apparel"] },
  { id: "WH-004", name: "Rotterdam Hub", lat: 51.9225, lng: 4.4792, capacity: 15000, current: 7200, stockoutDays: 18, items: ["General", "Textiles"] },
  { id: "WH-005", name: "Singapore Node", lat: 1.3521, lng: 103.8198, capacity: 9000, current: 4500, stockoutDays: 22, items: ["Consumer Goods", "Electronics"] },
  { id: "WH-006", name: "Dubai Hub", lat: 25.2048, lng: 55.2708, capacity: 7000, current: 1400, stockoutDays: 5, items: ["Textiles", "Energy"] },
];

export const disruptions = [
  { id: "DIS-001", type: "weather", title: "Typhoon Nari", region: "South China Sea", severity: "critical", probability: 94, affectedRoutes: ["SHP-001", "SHP-007"], timestamp: new Date(Date.now() - 3600000), description: "Category 4 typhoon expected to impact major shipping lanes" },
  { id: "DIS-002", type: "port", title: "Port Congestion — LA", region: "Los Angeles", severity: "high", probability: 87, affectedRoutes: ["SHP-001"], timestamp: new Date(Date.now() - 7200000), description: "Labor dispute causing 2–3 day delays at Port of Los Angeles" },
  { id: "DIS-003", type: "geopolitical", title: "Suez Canal Slowdown", region: "Red Sea", severity: "medium", probability: 72, affectedRoutes: ["SHP-003"], timestamp: new Date(Date.now() - 10800000), description: "Security tensions causing routing delays through Suez" },
  { id: "DIS-004", type: "weather", title: "North Sea Storm", region: "Northern Europe", severity: "high", probability: 81, affectedRoutes: ["SHP-005", "SHP-002"], timestamp: new Date(Date.now() - 1800000), description: "Severe storm system disrupting Hamburg–Rotterdam corridor" },
];

export const kpiData = {
  activeShipments: 7,
  atRiskRoutes: 4,
  supplierHealth: 68,
  stockoutWarnings: 2,
  totalValue: 13150000,
  savedToday: 127000,
  co2Saved: 4.2,
};

export const analyticsData = {
  disruptionTrend: [
    { month: "Oct", count: 12 }, { month: "Nov", count: 18 }, { month: "Dec", count: 9 },
    { month: "Jan", count: 22 }, { month: "Feb", count: 15 }, { month: "Mar", count: 27 },
  ],
  costSavings: [
    { month: "Oct", saved: 45000 }, { month: "Nov", saved: 62000 }, { month: "Dec", saved: 38000 },
    { month: "Jan", saved: 91000 }, { month: "Feb", saved: 74000 }, { month: "Mar", saved: 127000 },
  ],
  supplierPerf: suppliers.map(s => ({ name: s.name.split(" ")[0], score: 100 - s.riskScore })),
  inventoryForecast: warehouses.map(w => ({ name: w.name.split(" ")[0], fill: Math.round((w.current / w.capacity) * 100) })),
};

export const routes = [
  {
    id: "RT-001", shipmentId: "SHP-001",
    current: { path: [[31.23, 121.47], [35.68, 139.65], [21.31, -157.86], [34.05, -118.24]], distance: 11243, time: "18 days", cost: 42000, risk: "high" },
    optimized: { path: [[31.23, 121.47], [51.5, 179.0], [57.0, -145.0], [34.05, -118.24]], distance: 10890, time: "16 days", cost: 38500, risk: "low" },
    savings: { time: "2 days", cost: 3500, riskReduction: "73%" }
  }
];
