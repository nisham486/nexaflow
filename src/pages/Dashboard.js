import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { shipments, suppliers, warehouses, kpiData, disruptions } from "../data/mockData";
import {
  Ship, AlertTriangle, Factory, Package,
  TrendingUp, DollarSign, Leaf, Activity
} from "lucide-react";

const STATUS_COLOR = {
  "on-track": "#00f5c4",
  "at-risk": "#ffc533",
  "delayed": "#ff9500",
  "critical": "#ff4560",
};

const RISK_COLOR = { low: "#00f5c4", medium: "#ffc533", high: "#ff4560" };

export default function Dashboard() {
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 3000);
    return () => clearInterval(t);
  }, []);

  const activeShipments = shipments.length;
  const atRisk = shipments.filter(s => s.status === "at-risk" || s.status === "critical" || s.status === "delayed").length;
  const avgHealth = Math.round(suppliers.reduce((a, s) => a + (100 - s.riskScore), 0) / suppliers.length);
  const stockouts = warehouses.filter(w => w.stockoutDays <= 7).length;

  const kpis = [
    { label: "Active Shipments", value: activeShipments, icon: Ship, color: "#3b8bff", change: "+2 today", bg: "rgba(59,139,255,0.15)" },
    { label: "At-Risk Routes", value: atRisk, icon: AlertTriangle, color: "#ff4560", change: "↑1 since 6am", bg: "rgba(255,69,96,0.15)" },
    { label: "Supplier Health", value: `${avgHealth}%`, icon: Factory, color: "#ffc533", change: "−3 pts", bg: "rgba(255,197,51,0.15)" },
    { label: "Stockout Warnings", value: stockouts, icon: Package, color: "#ff9500", change: "Chicago critical", bg: "rgba(255,149,0,0.15)" },
    { label: "Total Cargo Value", value: "$13.1M", icon: DollarSign, color: "#00f5c4", change: "in transit", bg: "rgba(0,245,196,0.15)" },
    { label: "Savings Today", value: "$127K", icon: TrendingUp, color: "#00f5c4", change: "via rerouting", bg: "rgba(0,245,196,0.15)" },
    { label: "CO₂ Avoided", value: "4.2t", icon: Leaf, color: "#00e5b0", change: "eco routes", bg: "rgba(0,229,176,0.15)" },
    { label: "System Health", value: "98%", icon: Activity, color: "#00f5c4", change: "All nominal", bg: "rgba(0,245,196,0.15)" },
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Live Operations Dashboard</div>
          <div className="page-subtitle">Real-time supply chain intelligence · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <span className="badge low">
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00f5c4", display: "inline-block" }} />
            LIVE
          </span>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="kpi-grid">
        {kpis.map((k, i) => (
          <div key={i} className="kpi-card" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="kpi-icon" style={{ background: k.bg }}>
              <k.icon size={16} style={{ color: k.color }} />
            </div>
            <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-change">{k.change}</div>
          </div>
        ))}
      </div>

      {/* Map + Disruptions */}
      <div className="grid-2 section">
        <div className="card" style={{ padding: 0 }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="card-title" style={{ margin: 0 }}>🌍 Global Shipment Map</span>
            <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--text-muted)" }}>
              {Object.entries(STATUS_COLOR).map(([k, v]) => (
                <span key={k} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: v, display: "inline-block" }} />
                  {k.replace("-", " ")}
                </span>
              ))}
            </div>
          </div>
          <div className="map-wrapper" style={{ height: 420, borderRadius: 0 }}>
            <MapContainer
              center={[20, 10]}
              zoom={2}
              style={{ height: "100%", width: "100%" }}
              zoomControl={false}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution=""
              />
              {/* Shipment routes */}
              {shipments.map(s => (
                <Polyline
                  key={s.id}
                  positions={[[s.lat1, s.lng1], [s.lat2, s.lng2]]}
                  pathOptions={{
                    color: STATUS_COLOR[s.status],
                    weight: s.priority === "high" ? 2.5 : 1.5,
                    opacity: 0.7,
                    dashArray: s.status === "at-risk" ? "6,4" : undefined,
                  }}
                />
              ))}
              {/* Shipment markers */}
              {shipments.map(s => (
                <React.Fragment key={s.id}>
                  <CircleMarker
                    center={[s.lat1, s.lng1]}
                    radius={6}
                    pathOptions={{ color: STATUS_COLOR[s.status], fillColor: STATUS_COLOR[s.status], fillOpacity: 0.9, weight: 2 }}
                    eventHandlers={{ click: () => setSelectedShipment(s) }}
                  >
                    <Tooltip>{s.origin} → {s.destination}</Tooltip>
                    <Popup>
                      <div style={{ minWidth: 180 }}>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{s.id}</div>
                        <div>{s.origin} → {s.destination}</div>
                        <div style={{ marginTop: 6, fontSize: 12 }}>Cargo: {s.cargo}</div>
                        <div style={{ fontSize: 12 }}>Value: ${(s.value / 1000).toFixed(0)}K</div>
                        <div style={{ fontSize: 12, color: STATUS_COLOR[s.status] }}>Status: {s.status}</div>
                        {s.delay > 0 && <div style={{ fontSize: 12, color: "#ff4560" }}>Delay: {s.delay}hrs</div>}
                      </div>
                    </Popup>
                  </CircleMarker>
                  <CircleMarker
                    center={[s.lat2, s.lng2]}
                    radius={5}
                    pathOptions={{ color: STATUS_COLOR[s.status], fillColor: STATUS_COLOR[s.status], fillOpacity: 0.5, weight: 1.5 }}
                  />
                </React.Fragment>
              ))}
              {/* Supplier markers */}
              {suppliers.map(s => (
                <CircleMarker
                  key={s.id}
                  center={[s.lat, s.lng]}
                  radius={4}
                  pathOptions={{ color: RISK_COLOR[s.status], fillColor: RISK_COLOR[s.status], fillOpacity: 0.7, weight: 1.5 }}
                >
                  <Tooltip>{s.name} — Risk: {s.riskScore}</Tooltip>
                </CircleMarker>
              ))}
              {/* Warehouse markers */}
              {warehouses.map(w => (
                <CircleMarker
                  key={w.id}
                  center={[w.lat, w.lng]}
                  radius={7}
                  pathOptions={{
                    color: w.stockoutDays <= 7 ? "#ff4560" : "#3b8bff",
                    fillColor: w.stockoutDays <= 7 ? "#ff4560" : "#3b8bff",
                    fillOpacity: 0.6, weight: 2
                  }}
                >
                  <Tooltip>📦 {w.name}: {w.stockoutDays}d stock</Tooltip>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Right panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Active Disruptions */}
          <div className="card" style={{ flex: 1 }}>
            <div className="card-title">⚡ Active Disruptions</div>
            {disruptions.map(d => (
              <div key={d.id} style={{
                display: "flex", gap: 10, alignItems: "flex-start",
                padding: "10px 0", borderBottom: "1px solid var(--border-2)"
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: d.severity === "critical" ? "rgba(255,69,96,0.15)" : d.severity === "high" ? "rgba(255,149,0,0.15)" : "rgba(255,197,51,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0
                }}>
                  {d.type === "weather" ? "🌪️" : d.type === "port" ? "⚓" : "🌍"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{d.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 5 }}>{d.region}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className={`badge ${d.severity}`}>{d.severity}</span>
                    <div style={{ flex: 1, height: 4, background: "var(--bg-3)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 2,
                        width: `${d.probability}%`,
                        background: d.severity === "critical" ? "#ff4560" : d.severity === "high" ? "#ff9500" : "#ffc533"
                      }} />
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)", minWidth: 32 }}>{d.probability}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Shipment list */}
          <div className="card" style={{ flex: 1.2 }}>
            <div className="card-title">🚢 Shipment Status</div>
            <div style={{ overflow: "auto", maxHeight: 220 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Route</th>
                    <th>Status</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {shipments.map(s => (
                    <tr key={s.id} style={{ cursor: "pointer" }} onClick={() => setSelectedShipment(s)}>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{s.id}</td>
                      <td style={{ fontSize: 12 }}>{s.origin.split(" ")[0]} → {s.destination.split(" ")[0]}</td>
                      <td><span className={`badge ${s.status}`}>{s.status}</span></td>
                      <td><span className={`badge ${s.priority}`}>{s.priority}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Selected shipment detail */}
      {selectedShipment && (
        <div className="card fade-in" style={{ border: "1px solid var(--accent)", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div className="card-title">📦 Shipment Detail — {selectedShipment.id}</div>
            <button className="btn btn-outline" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setSelectedShipment(null)}>✕</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
            {[
              ["Route", `${selectedShipment.origin} → ${selectedShipment.destination}`],
              ["Cargo", selectedShipment.cargo],
              ["Value", `$${(selectedShipment.value / 1000).toFixed(0)}K`],
              ["Carrier", selectedShipment.carrier],
              ["Delay", selectedShipment.delay > 0 ? `${selectedShipment.delay}hrs` : "None"],
            ].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
                <div style={{ fontWeight: 600, color: label === "Delay" && selectedShipment.delay > 0 ? "#ff4560" : "var(--text)" }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
