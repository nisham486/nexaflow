import React, { useState } from "react";
import { disruptions, shipments } from "../data/mockData";
import { RefreshCw, Filter } from "lucide-react";

const TYPES = ["All", "Weather", "Port", "Geopolitical"];

export default function DisruptionMonitor() {
  const [filter, setFilter] = useState("All");
  const [running, setRunning] = useState(false);
  const [lastScan, setLastScan] = useState(new Date());

  const filtered = filter === "All"
    ? disruptions
    : disruptions.filter(d => d.type === filter.toLowerCase());

  function runScan() {
    setRunning(true);
    setTimeout(() => { setRunning(false); setLastScan(new Date()); }, 2000);
  }

  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  const sorted = [...filtered].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Disruption Monitor</div>
          <div className="page-subtitle">AI-powered 24–72hr disruption prediction engine</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Last scan: {lastScan.toLocaleTimeString()}</span>
          <button className="btn btn-primary" onClick={runScan} disabled={running}>
            <RefreshCw size={14} style={{ animation: running ? "spin 1s linear infinite" : "none" }} />
            {running ? "Scanning..." : "Run AI Scan"}
          </button>
        </div>
      </div>

      {/* Summary row */}
      <div className="kpi-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", marginBottom: 20 }}>
        {[
          { sev: "critical", count: disruptions.filter(d => d.severity === "critical").length, color: "#ff4560", bg: "rgba(255,69,96,0.12)" },
          { sev: "high", count: disruptions.filter(d => d.severity === "high").length, color: "#ff9500", bg: "rgba(255,149,0,0.12)" },
          { sev: "medium", count: disruptions.filter(d => d.severity === "medium").length, color: "#ffc533", bg: "rgba(255,197,51,0.12)" },
          { sev: "low", count: 0, color: "#00f5c4", bg: "rgba(0,245,196,0.12)" },
        ].map(({ sev, count, color, bg }) => (
          <div key={sev} className="kpi-card" style={{ borderColor: color + "33" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 32, fontWeight: 700, color }}>{count}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1 }}>{sev}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <Filter size={14} style={{ color: "var(--text-muted)", marginTop: 8 }} />
        {TYPES.map(t => (
          <button key={t}
            className={`btn ${filter === t ? "btn-primary" : "btn-outline"}`}
            style={{ padding: "6px 14px", fontSize: 12 }}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Disruption cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {sorted.map(d => (
          <div key={d.id} className={`disruption-card ${d.severity}`}>
            <div className="disruption-header">
              <div className="disruption-type-icon" style={{
                background: d.severity === "critical" ? "rgba(255,69,96,0.12)" : d.severity === "high" ? "rgba(255,149,0,0.12)" : "rgba(255,197,51,0.12)"
              }}>
                {d.type === "weather" ? "🌪️" : d.type === "port" ? "⚓" : "🌍"}
              </div>
              <div className="disruption-info">
                <div className="disruption-title">{d.title}</div>
                <div className="disruption-desc">{d.description}</div>
              </div>
              <span className={`badge ${d.severity}`}>{d.severity.toUpperCase()}</span>
            </div>

            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 5 }}>DISRUPTION PROBABILITY</div>
              <div className="prob-bar">
                <div className="progress-bar" style={{ flex: 1 }}>
                  <div className="progress-fill" style={{
                    width: `${d.probability}%`,
                    background: d.severity === "critical" ? "#ff4560" : d.severity === "high" ? "#ff9500" : "#ffc533"
                  }} />
                </div>
                <span className="prob-label" style={{
                  color: d.severity === "critical" ? "#ff4560" : d.severity === "high" ? "#ff9500" : "#ffc533"
                }}>{d.probability}%</span>
              </div>
            </div>

            <div className="disruption-meta">
              <div className="meta-item">
                <strong>{d.region}</strong>Region
              </div>
              <div className="meta-item">
                <strong>{d.affectedRoutes.length}</strong>Routes Affected
              </div>
              <div className="meta-item">
                <strong>{d.type.charAt(0).toUpperCase() + d.type.slice(1)}</strong>Type
              </div>
              <div className="meta-item">
                <strong>{Math.floor((Date.now() - d.timestamp) / 3600000)}h ago</strong>Detected
              </div>
            </div>

            <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--border-2)", display: "flex", gap: 8 }}>
              <button className="btn btn-outline" style={{ fontSize: 11, padding: "5px 12px" }}>View on Map</button>
              <button className="btn btn-primary" style={{ fontSize: 11, padding: "5px 12px" }}>Auto-Reroute</button>
              <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-muted)", alignSelf: "center" }}>
                Affects: {d.affectedRoutes.join(", ")}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Affected shipments */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-title">🚢 Affected Shipments</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Shipment</th><th>Route</th><th>Cargo</th><th>Disruption</th><th>Delay</th><th>Value at Risk</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {shipments.filter(s => s.status !== "on-track").map(s => (
              <tr key={s.id}>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{s.id}</td>
                <td>{s.origin} → {s.destination}</td>
                <td>{s.cargo}</td>
                <td><span className={`badge ${s.status}`}>{s.status}</span></td>
                <td style={{ color: s.delay > 0 ? "#ff4560" : "var(--text-muted)" }}>
                  {s.delay > 0 ? `+${s.delay}hrs` : "—"}
                </td>
                <td style={{ fontFamily: "var(--font-mono)" }}>${(s.value / 1000).toFixed(0)}K</td>
                <td>
                  <button className="btn btn-primary" style={{ fontSize: 11, padding: "4px 10px" }}>Reroute</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
