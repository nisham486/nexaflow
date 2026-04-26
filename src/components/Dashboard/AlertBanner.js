import React from "react";
import { AlertTriangle } from "lucide-react";

const alerts = [
  "🌪️ CRITICAL: Typhoon Nari approaching South China Sea — 3 routes affected",
  "⚠️ HIGH: LA Port congestion — SHP-001 delayed 18hrs",
  "🔴 CRITICAL: SHP-005 Hamburg–Chicago route at risk — Storm system",
  "📦 LOW STOCK: Chicago Warehouse at 26% capacity — Stockout in 3 days",
  "🏭 SUPPLIER ALERT: TechCore Electronics risk score elevated to 78/100",
];

export default function AlertBanner() {
  const doubled = [...alerts, ...alerts];
  return (
    <div className="alert-banner">
      <AlertTriangle size={14} className="alert-icon" />
      <div className="alert-ticker">
        <div className="alert-ticker-inner">
          {doubled.map((a, i) => (
            <span key={i} className="ticker-item">
              {a}
              <span className="ticker-sep">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
