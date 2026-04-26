import React, { useState } from "react";
import { suppliers, shipments } from "../data/mockData";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const RISK_COLOR = { low: "#00f5c4", medium: "#ffc533", high: "#ff4560" };
const EMOJI = { China: "🇨🇳", Germany: "🇩🇪", India: "🇮🇳", Japan: "🇯🇵", Brazil: "🇧🇷", UAE: "🇦🇪", Sweden: "🇸🇪" };

export default function SupplierPanel() {
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState("riskScore");

  const sorted = [...suppliers].sort((a, b) =>
    sort === "riskScore" ? b.riskScore - a.riskScore : a.name.localeCompare(b.name)
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Supplier Risk Engine</div>
          <div className="page-subtitle">Real-time supplier health scoring across {suppliers.length} global partners</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className={`btn ${sort === "riskScore" ? "btn-primary" : "btn-outline"}`} style={{ fontSize: 12, padding: "6px 14px" }} onClick={() => setSort("riskScore")}>By Risk</button>
          <button className={`btn ${sort === "name" ? "btn-primary" : "btn-outline"}`} style={{ fontSize: 12, padding: "6px 14px" }} onClick={() => setSort("name")}>A–Z</button>
        </div>
      </div>

      <div className="grid-2 section">
        {/* Supplier list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sorted.map(s => (
            <div key={s.id} className="supplier-card" onClick={() => setSelected(s)}
              style={{ borderColor: selected?.id === s.id ? "var(--accent)" : undefined }}>
              <div className="supplier-avatar">{EMOJI[s.country] || "🏭"}</div>
              <div className="supplier-info">
                <div className="supplier-name">{s.name}</div>
                <div className="supplier-country">{s.country} · {s.category}</div>
                <div className="supplier-score-bar">
                  <div className="score-track">
                    <div className="score-fill" style={{
                      width: `${s.riskScore}%`,
                      background: RISK_COLOR[s.status]
                    }} />
                  </div>
                  <span className={`risk-score risk-${s.status}`}>{s.riskScore}</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <span className={`badge ${s.status}`}>{s.status}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.delays} delays</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Map + detail */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="map-wrapper" style={{ height: 300 }}>
            <MapContainer center={[20, 30]} zoom={1} style={{ height: "100%", width: "100%" }} zoomControl={false}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution="" />
              {suppliers.map(s => (
                <CircleMarker key={s.id} center={[s.lat, s.lng]}
                  radius={s.riskScore > 60 ? 12 : s.riskScore > 30 ? 9 : 7}
                  pathOptions={{ color: RISK_COLOR[s.status], fillColor: RISK_COLOR[s.status], fillOpacity: 0.75, weight: 2 }}
                  eventHandlers={{ click: () => setSelected(s) }}>
                  <Popup>
                    <div style={{ minWidth: 160 }}>
                      <div style={{ fontWeight: 700 }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: RISK_COLOR[s.status] }}>Risk Score: {s.riskScore}/100</div>
                      <div style={{ fontSize: 12 }}>Delays: {s.delays} | Disruptions: {s.disruptions}</div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>

          {selected ? (
            <div className="card fade-in" style={{ borderColor: RISK_COLOR[selected.status] }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-display)" }}>{EMOJI[selected.country]} {selected.name}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 3 }}>{selected.country} · {selected.category}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className={`risk-score risk-${selected.status}`} style={{ fontSize: 32 }}>{selected.riskScore}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)" }}>RISK SCORE</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
                {[
                  ["Delays (90d)", selected.delays],
                  ["Disruptions", selected.disruptions],
                  ["Status", selected.status.toUpperCase()],
                ].map(([l, v]) => (
                  <div key={l} style={{ background: "var(--bg-3)", borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 4 }}>{l}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 16 }}>{v}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 12, marginBottom: 8, color: "var(--text-muted)" }}>RISK BREAKDOWN</div>
              {[
                { label: "Geopolitical Risk", val: selected.riskScore * 0.35 },
                { label: "Delay History", val: selected.delays * 5 },
                { label: "Disruption Exposure", val: selected.disruptions * 15 },
              ].map(({ label, val }) => (
                <div key={label} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span>{label}</span>
                    <span style={{ fontFamily: "var(--font-mono)" }}>{Math.min(100, Math.round(val))}/100</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{
                      width: `${Math.min(100, val)}%`,
                      background: RISK_COLOR[selected.status]
                    }} />
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                <button className="btn btn-primary" style={{ fontSize: 12, padding: "7px 14px" }}>View Shipments</button>
                <button className="btn btn-outline" style={{ fontSize: 12, padding: "7px 14px" }}>Set Alert</button>
                <button className="btn btn-danger" style={{ fontSize: 12, padding: "7px 14px" }}>Flag Risk</button>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🏭</div>
              <div>Click a supplier to view detailed risk analysis</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
