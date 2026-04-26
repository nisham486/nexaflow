import React from "react";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { analyticsData, suppliers, warehouses } from "../data/mockData";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const CHART_OPTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: "#111d2e", borderColor: "#1a2e48", borderWidth: 1, titleColor: "#e8f4f0", bodyColor: "#e8f4f090" } },
  scales: {
    x: { grid: { color: "rgba(0,245,196,0.06)" }, ticks: { color: "#e8f4f050", font: { size: 11 } } },
    y: { grid: { color: "rgba(0,245,196,0.06)" }, ticks: { color: "#e8f4f050", font: { size: 11 } } }
  }
};

export default function AnalyticsPage() {
  const disruptionChart = {
    labels: analyticsData.disruptionTrend.map(d => d.month),
    datasets: [{
      label: "Disruptions",
      data: analyticsData.disruptionTrend.map(d => d.count),
      backgroundColor: "rgba(255,69,96,0.3)",
      borderColor: "#ff4560",
      borderWidth: 2,
      borderRadius: 6,
    }]
  };

  const savingsChart = {
    labels: analyticsData.costSavings.map(d => d.month),
    datasets: [{
      label: "Savings ($)",
      data: analyticsData.costSavings.map(d => d.saved),
      borderColor: "#00f5c4",
      backgroundColor: "rgba(0,245,196,0.1)",
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#00f5c4",
    }]
  };

  const supplierChart = {
    labels: analyticsData.supplierPerf.map(s => s.name),
    datasets: [{
      data: analyticsData.supplierPerf.map(s => s.score),
      backgroundColor: analyticsData.supplierPerf.map(s =>
        s.score >= 80 ? "rgba(0,245,196,0.6)" : s.score >= 50 ? "rgba(255,197,51,0.6)" : "rgba(255,69,96,0.6)"
      ),
      borderColor: analyticsData.supplierPerf.map(s =>
        s.score >= 80 ? "#00f5c4" : s.score >= 50 ? "#ffc533" : "#ff4560"
      ),
      borderWidth: 1, borderRadius: 4,
    }]
  };

  const invChart = {
    labels: analyticsData.inventoryForecast.map(w => w.name),
    datasets: [{
      data: analyticsData.inventoryForecast.map(w => w.fill),
      backgroundColor: analyticsData.inventoryForecast.map(w =>
        w.fill >= 70 ? "rgba(0,245,196,0.7)" : w.fill >= 40 ? "rgba(255,197,51,0.7)" : "rgba(255,69,96,0.7)"
      ),
      borderWidth: 0,
    }]
  };

  const doughnutOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom", labels: { color: "#e8f4f070", font: { size: 11 }, padding: 12 } },
      tooltip: { backgroundColor: "#111d2e", borderColor: "#1a2e48", borderWidth: 1, titleColor: "#e8f4f0", bodyColor: "#e8f4f090" }
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Predictive Analytics</div>
          <div className="page-subtitle">6-month trend analysis · Cost impact · Supplier performance</div>
        </div>
      </div>

      {/* Summary row */}
      <div className="kpi-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", marginBottom: 24 }}>
        {[
          { label: "Total Saved (6mo)", value: "$437K", color: "#00f5c4" },
          { label: "Disruptions (6mo)", value: "103", color: "#ff4560" },
          { label: "Avg Supplier Score", value: "68/100", color: "#ffc533" },
          { label: "CO₂ Avoided", value: "18.4t", color: "#00e5b0" },
        ].map(({ label, value, color }) => (
          <div key={label} className="kpi-card">
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 26, fontWeight: 700, color }}>{value}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid-2 section">
        <div className="card">
          <div className="card-title">⚡ Disruption Trend (6mo)</div>
          <div style={{ height: 220 }}>
            <Bar data={disruptionChart} options={CHART_OPTS} />
          </div>
        </div>
        <div className="card">
          <div className="card-title">💰 Cost Savings via AI Rerouting</div>
          <div style={{ height: 220 }}>
            <Line data={savingsChart} options={CHART_OPTS} />
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid-2 section">
        <div className="card">
          <div className="card-title">🏭 Supplier Health Scores</div>
          <div style={{ height: 220 }}>
            <Bar data={supplierChart} options={CHART_OPTS} />
          </div>
        </div>
        <div className="card">
          <div className="card-title">📦 Warehouse Fill Rates</div>
          <div style={{ height: 220 }}>
            <Doughnut data={invChart} options={doughnutOpts} />
          </div>
        </div>
      </div>

      {/* Insight cards */}
      <div className="grid-3 section">
        {[
          { icon: "📈", title: "Disruptions Trending Up", body: "March saw a 80% spike over Jan. South China Sea weather events are the primary driver. AI model confidence: 91%.", color: "#ff4560" },
          { icon: "💡", title: "Top Saving Opportunity", body: "Rerouting SHP-001 and SHP-005 via Northern Pacific could save $50K+ this quarter. Recommend: apply today.", color: "#00f5c4" },
          { icon: "🌱", title: "Eco Route Insight", body: "Switching 3 routes to rail+sea hybrid cuts CO₂ by est. 4.2 tonnes/month and reduces fuel cost by 12%.", color: "#00e5b0" },
        ].map(({ icon, title, body, color }) => (
          <div key={title} className="card" style={{ borderColor: color + "33" }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 8, color }}>{title}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>{body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
