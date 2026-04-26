import React, { useState } from "react";
import { warehouses } from "../data/mockData";
import { AlertTriangle, ArrowRight, Package } from "lucide-react";

export default function InventoryManager() {
  const [transfers, setTransfers] = useState([]);
  const [restocked, setRestocked] = useState([]);

  function addTransfer(from, to) {
    setTransfers(t => [...t, { from, to, id: Date.now() }]);
  }

  function restock(id) {
    setRestocked(r => [...r, id]);
  }

  const critical = warehouses.filter(w => w.stockoutDays <= 7);
  const healthy = warehouses.filter(w => w.stockoutDays > 7);

  function fillColor(pct) {
    if (pct >= 80) return "#00f5c4";
    if (pct >= 50) return "#ffc533";
    if (pct >= 25) return "#ff9500";
    return "#ff4560";
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Smart Inventory Manager</div>
          <div className="page-subtitle">AI-powered stock tracking, forecasting & rebalancing across {warehouses.length} warehouses</div>
        </div>
        <span className="badge critical">
          <AlertTriangle size={11} /> {critical.length} STOCKOUT ALERTS
        </span>
      </div>

      {/* Overview KPIs */}
      <div className="kpi-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", marginBottom: 20 }}>
        {[
          { label: "Total Warehouses", value: warehouses.length, color: "#3b8bff" },
          { label: "Critical Stock", value: critical.length, color: "#ff4560" },
          { label: "Total Capacity", value: `${(warehouses.reduce((a, w) => a + w.capacity, 0) / 1000).toFixed(0)}K`, color: "#00f5c4" },
          { label: "Avg Fill Rate", value: `${Math.round(warehouses.reduce((a, w) => a + (w.current / w.capacity) * 100, 0) / warehouses.length)}%`, color: "#ffc533" },
        ].map(({ label, value, color }) => (
          <div key={label} className="kpi-card">
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 28, fontWeight: 700, color }}>{value}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Critical alerts */}
      {critical.length > 0 && (
        <div className="card section" style={{ borderColor: "rgba(255,69,96,0.3)", background: "rgba(255,69,96,0.04)" }}>
          <div className="card-title">🚨 Critical Stockout Alerts</div>
          {critical.map(w => {
            const pct = Math.round((w.current / w.capacity) * 100);
            const isRestocked = restocked.includes(w.id);
            return (
              <div key={w.id} style={{
                display: "flex", alignItems: "center", gap: 16, padding: "12px 0",
                borderBottom: "1px solid var(--border-2)"
              }}>
                <div style={{ fontSize: 24 }}>⚠️</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{w.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>
                    Items: {w.items.join(", ")} · Stockout in {w.stockoutDays} days
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{ width: `${pct}%`, background: fillColor(pct) }} />
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, minWidth: 36, color: fillColor(pct) }}>{pct}%</span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)", minWidth: 90 }}>{w.current.toLocaleString()} / {w.capacity.toLocaleString()}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {isRestocked ? (
                    <span className="badge low">✓ Restocked</span>
                  ) : (
                    <>
                      <button className="btn btn-primary" style={{ fontSize: 12, padding: "6px 12px" }} onClick={() => restock(w.id)}>
                        Auto Restock
                      </button>
                      <button className="btn btn-outline" style={{ fontSize: 12, padding: "6px 12px" }}
                        onClick={() => addTransfer(healthy[0]?.name, w.name)}>
                        Transfer Stock
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* All warehouses */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 20 }}>
        {warehouses.map(w => {
          const pct = Math.round((w.current / w.capacity) * 100);
          const fc = fillColor(pct);
          return (
            <div key={w.id} className="inventory-item">
              <div className="inventory-header">
                <div>
                  <div className="inventory-name">📦 {w.name}</div>
                  <div className="inventory-location">{w.items.join(", ")}</div>
                </div>
                <span className={`badge ${w.stockoutDays <= 7 ? "critical" : w.stockoutDays <= 14 ? "high" : "low"}`}>
                  {w.stockoutDays}d stock
                </span>
              </div>

              <div style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                  <span style={{ color: "var(--text-muted)" }}>Fill Level</span>
                  <span style={{ fontFamily: "var(--font-mono)", color: fc }}>{pct}%</span>
                </div>
                <div className="progress-bar" style={{ height: 8 }}>
                  <div className="progress-fill" style={{ width: `${pct}%`, background: fc }} />
                </div>
              </div>

              <div className="inventory-stats">
                <div className="inv-stat">
                  <div className="inv-stat-val" style={{ color: fc }}>{w.current.toLocaleString()}</div>
                  <div className="inv-stat-lbl">Current Units</div>
                </div>
                <div className="inv-stat">
                  <div className="inv-stat-val">{w.capacity.toLocaleString()}</div>
                  <div className="inv-stat-lbl">Max Capacity</div>
                </div>
                <div className="inv-stat">
                  <div className="inv-stat-val" style={{ color: w.stockoutDays <= 7 ? "#ff4560" : "var(--text)" }}>
                    {w.stockoutDays}d
                  </div>
                  <div className="inv-stat-lbl">Until Stockout</div>
                </div>
                <div className="inv-stat">
                  <div className="inv-stat-val" style={{ color: "#3b8bff" }}>
                    {Math.round(w.capacity * 0.2).toLocaleString()}
                  </div>
                  <div className="inv-stat-lbl">Safety Stock</div>
                </div>
              </div>

              {w.stockoutDays <= 14 && !restocked.includes(w.id) && (
                <button className="btn btn-primary" style={{ width: "100%", marginTop: 12, fontSize: 12 }}
                  onClick={() => restock(w.id)}>
                  <Package size={13} /> Trigger Restock
                </button>
              )}
              {restocked.includes(w.id) && (
                <div className="badge low" style={{ marginTop: 10, display: "flex", justifyContent: "center" }}>
                  ✓ Restock order placed
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Transfer log */}
      {transfers.length > 0 && (
        <div className="card fade-in">
          <div className="card-title">↔️ Pending Transfers</div>
          {transfers.map(t => (
            <div key={t.id} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 0",
              borderBottom: "1px solid var(--border-2)", fontSize: 13
            }}>
              <span>{t.from}</span>
              <ArrowRight size={14} style={{ color: "var(--accent)" }} />
              <span>{t.to}</span>
              <span className="badge low" style={{ marginLeft: "auto" }}>Transfer Initiated</span>
            </div>
          ))}
        </div>
      )}

      {/* Demand forecast note */}
      <div className="card" style={{ background: "rgba(59,139,255,0.05)", borderColor: "rgba(59,139,255,0.2)", marginTop: 16 }}>
        <div className="card-title">📈 Demand Forecast (Next 30 Days)</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {warehouses.slice(0, 3).map(w => (
            <div key={w.id} style={{ background: "var(--bg-3)", borderRadius: 8, padding: "12px 14px" }}>
              <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 13 }}>{w.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Projected demand: <strong style={{ color: "var(--text)" }}>+{Math.round(w.current * 0.15).toLocaleString()} units</strong></div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>Recommended order: <strong style={{ color: "#3b8bff" }}>{Math.round(w.capacity * 0.3).toLocaleString()} units</strong></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
