import React, { useState } from "react";
import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { shipments, routes } from "../data/mockData";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function RouteOptimizer() {
  const [selected, setSelected] = useState(shipments[0]);
  const [applied, setApplied] = useState(false);
  const [showBoth, setShowBoth] = useState(true);

  const route = routes.find(r => r.shipmentId === selected.id) || null;

  function applyRoute() {
    setApplied(true);
    setTimeout(() => setApplied(false), 4000);
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Dynamic Route Optimizer</div>
          <div className="page-subtitle">Dijkstra/A* graph optimization with real-time risk avoidance</div>
        </div>
      </div>

      <div className="grid-2 section">
        {/* Shipment selector */}
        <div className="card">
          <div className="card-title">🚢 Select Shipment</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {shipments.map(s => (
              <button key={s.id} onClick={() => { setSelected(s); setApplied(false); }}
                style={{
                  background: selected.id === s.id ? "var(--accent-dim)" : "var(--bg-3)",
                  border: `1px solid ${selected.id === s.id ? "var(--accent)" : "var(--border)"}`,
                  borderRadius: 8, padding: "10px 14px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  cursor: "pointer", textAlign: "left", color: "var(--text)",
                  fontFamily: "var(--font-body)", transition: "all 0.2s"
                }}>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)", marginBottom: 2 }}>{s.id}</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{s.origin} → {s.destination}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.cargo} · ${(s.value / 1000).toFixed(0)}K</div>
                </div>
                <span className={`badge ${s.status}`}>{s.status}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Route details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {route ? (
            <>
              <div className="route-compare">
                <div className="route-option current">
                  <div className="route-label current">⚠ Current Route</div>
                  {[["Distance", `${route.current.distance.toLocaleString()} km`], ["Est. Time", route.current.time], ["Cost", `$${route.current.cost.toLocaleString()}`], ["Risk", route.current.risk]].map(([l, v]) => (
                    <div key={l} className="route-stat">
                      <span style={{ color: "var(--text-muted)" }}>{l}</span>
                      <span className="route-stat-val" style={{ color: l === "Risk" ? "#ff4560" : "var(--text)" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="route-option optimized">
                  <div className="route-label optimized">✓ Optimized Route</div>
                  {[["Distance", `${route.optimized.distance.toLocaleString()} km`], ["Est. Time", route.optimized.time], ["Cost", `$${route.optimized.cost.toLocaleString()}`], ["Risk", route.optimized.risk]].map(([l, v]) => (
                    <div key={l} className="route-stat">
                      <span style={{ color: "var(--text-muted)" }}>{l}</span>
                      <span className="route-stat-val" style={{ color: l === "Risk" ? "#00f5c4" : "var(--text)" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {[["⏱ Time Saved", route.savings.time, "#00f5c4"], ["💰 Cost Saved", `$${route.savings.cost.toLocaleString()}`, "#00f5c4"], ["🛡 Risk Reduced", route.savings.riskReduction, "#00f5c4"]].map(([l, v, c]) => (
                  <div key={l} style={{ background: "var(--bg-3)", borderRadius: 8, padding: "12px 14px", textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 20, fontWeight: 700, color: c }}>{v}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-primary" onClick={applyRoute} style={{ flex: 1 }}>
                  {applied ? <><CheckCircle size={14} /> Route Applied!</> : <><ArrowRight size={14} /> Apply Optimized Route</>}
                </button>
                <button className="btn btn-outline" onClick={() => setShowBoth(!showBoth)} style={{ flex: 1 }}>
                  {showBoth ? "Show Optimized Only" : "Compare Both"}
                </button>
              </div>

              {applied && (
                <div className="cost-card fade-in">
                  <div className="cost-amount">$3,500</div>
                  <div className="cost-label">Estimated savings applied · 2 days faster</div>
                </div>
              )}
            </>
          ) : (
            <div className="card" style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🗺️</div>
              <div>Route optimization not yet available for this shipment.</div>
              <div style={{ fontSize: 12, marginTop: 8 }}>Select SHP-001 for the full demo.</div>
            </div>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="card section" style={{ padding: 0 }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)" }}>
          <span className="card-title" style={{ margin: 0 }}>🗺️ Route Visualization</span>
        </div>
        <div className="map-wrapper" style={{ height: 380, borderRadius: 0 }}>
          <MapContainer center={[30, -20]} zoom={2} style={{ height: "100%", width: "100%" }} zoomControl={false}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution="" />
            {route && showBoth && (
              <Polyline
                positions={route.current.path}
                pathOptions={{ color: "#ff4560", weight: 2.5, dashArray: "8,5", opacity: 0.8 }}
              />
            )}
            {route && (
              <Polyline
                positions={route.optimized.path}
                pathOptions={{ color: "#00f5c4", weight: 3, opacity: 0.9 }}
              />
            )}
            {/* Origin/destination markers */}
            <CircleMarker center={[selected.lat1, selected.lng1]} radius={8} pathOptions={{ color: "#3b8bff", fillColor: "#3b8bff", fillOpacity: 1 }}>
              <Tooltip permanent>{selected.origin}</Tooltip>
            </CircleMarker>
            <CircleMarker center={[selected.lat2, selected.lng2]} radius={8} pathOptions={{ color: "#00f5c4", fillColor: "#00f5c4", fillOpacity: 1 }}>
              <Tooltip permanent>{selected.destination}</Tooltip>
            </CircleMarker>
          </MapContainer>
        </div>
        <div style={{ padding: "10px 18px", display: "flex", gap: 24, fontSize: 12, color: "var(--text-muted)" }}>
          {showBoth && <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 20, height: 2, background: "#ff4560", display: "inline-block", borderTop: "2px dashed #ff4560" }} /> Current (at-risk) route</span>}
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 20, height: 2, background: "#00f5c4", display: "inline-block" }} /> Optimized route</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#3b8bff", display: "inline-block" }} /> Origin</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#00f5c4", display: "inline-block" }} /> Destination</span>
        </div>
      </div>
    </div>
  );
}
