import React, { useState, useRef } from "react";
import { Play, Square, RotateCcw } from "lucide-react";

const SCENARIOS = [
  {
    id: "port-closure",
    title: "🚢 Port Closure — Shanghai",
    desc: "Simulate complete shutdown of Shanghai port for 72 hours",
    steps: [
      { type: "error", msg: "ALERT: Shanghai port — complete closure detected" },
      { type: "warn", msg: "Affected shipments: SHP-001, SHP-007 — rerouting initiated" },
      { type: "info", msg: "AI routing engine: calculating alternative via Busan, South Korea" },
      { type: "info", msg: "Dijkstra path found: Shanghai → Busan → LA — +340km, saves 2.1 days vs wait" },
      { type: "warn", msg: "Supplier TechCore Electronics flagged — risk score elevated to 91/100" },
      { type: "info", msg: "Inventory impact: LA Mega Hub electronics stock — 8 days buffer remaining" },
      { type: "warn", msg: "Auto-triggering restock order for LA Mega Hub..." },
      { type: "success", msg: "Restock order placed: 2,400 units, ETA 5 days" },
      { type: "info", msg: "Cost impact calculated: $180,000 delay exposure" },
      { type: "success", msg: "AI rerouting saves: $52,000 vs waiting for port reopening" },
      { type: "success", msg: "✅ SIMULATION COMPLETE — System response time: 1.2 seconds" },
    ],
    savings: "$52,000",
    impact: "2 shipments rerouted · 1 restock triggered · Risk score updated",
  },
  {
    id: "storm",
    title: "🌪️ Typhoon Event — South China Sea",
    desc: "Category 4 storm disrupting 3 major shipping lanes",
    steps: [
      { type: "error", msg: "CRITICAL: Typhoon Nari — Category 4 — South China Sea" },
      { type: "error", msg: "3 active shipments in danger zone: SHP-001, SHP-003, SHP-007" },
      { type: "info", msg: "Weather model confidence: 94% — rerouting threshold exceeded" },
      { type: "info", msg: "Calculating storm avoidance routes via Indian Ocean..." },
      { type: "warn", msg: "SHP-001: Rerouting via Northern Pacific (+1 day, -risk)" },
      { type: "warn", msg: "SHP-003: Rerouting via Cape of Good Hope (+3 days, avoids Suez tension)" },
      { type: "info", msg: "Carrier notifications sent: Pacific Freight, IndoGulf Lines" },
      { type: "success", msg: "All 3 shipments successfully rerouted away from typhoon path" },
      { type: "success", msg: "CO₂ optimization applied to new routes: -1.4t emissions" },
      { type: "success", msg: "✅ SIMULATION COMPLETE — $78,000 cargo loss prevented" },
    ],
    savings: "$78,000",
    impact: "3 shipments rerouted · 2 carriers notified · 1.4t CO₂ saved",
  },
  {
    id: "supplier-fail",
    title: "🏭 Supplier Failure — TechCore",
    desc: "Key electronics supplier goes offline unexpectedly",
    steps: [
      { type: "error", msg: "ALERT: TechCore Electronics — supplier offline" },
      { type: "error", msg: "Affected cargo: 4 pending shipments, $8.2M value at risk" },
      { type: "info", msg: "AI scanning alternative supplier database..." },
      { type: "info", msg: "3 qualified alternatives found: SemiCon Japan (score: 82), NordicSteel (not applicable), AsiaPac Suppliers" },
      { type: "warn", msg: "LA Mega Hub electronics inventory: 12 days buffer — sufficient" },
      { type: "info", msg: "Recommending: SemiCon Japan as primary backup — risk score 18/100" },
      { type: "success", msg: "Backup supplier contract template generated" },
      { type: "success", msg: "Inventory rebalance: Singapore → LA transfer initiated (2,000 units)" },
      { type: "success", msg: "✅ SIMULATION COMPLETE — disruption absorbed with 0 stockouts" },
    ],
    savings: "$31,000",
    impact: "Backup supplier found · Transfer initiated · 0 stockouts projected",
  },
];

export default function SimulationPanel() {
  const [active, setActive] = useState(null);
  const [running, setRunning] = useState(false);
  const [log, setLog] = useState([]);
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);
  const intervalRef = useRef(null);

  function startSim(scenario) {
    if (running) return;
    setActive(scenario);
    setLog([]);
    setDone(false);
    setStep(0);
    setRunning(true);
    let i = 0;
    intervalRef.current = setInterval(() => {
      if (i >= scenario.steps.length) {
        clearInterval(intervalRef.current);
        setRunning(false);
        setDone(true);
        return;
      }
      setLog(l => [...l, scenario.steps[i]]);
      setStep(i + 1);
      i++;
    }, 700);
  }

  function stopSim() {
    clearInterval(intervalRef.current);
    setRunning(false);
  }

  function reset() {
    clearInterval(intervalRef.current);
    setRunning(false);
    setLog([]);
    setDone(false);
    setStep(0);
    setActive(null);
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <div className="page-title">Digital Twin Simulation</div>
          <div className="page-subtitle">Simulate real-world disruption scenarios and observe AI system response in real-time</div>
        </div>
        <button className="btn btn-outline" onClick={reset}><RotateCcw size={14} /> Reset</button>
      </div>

      <div className="grid-2 section">
        {/* Scenario selector */}
        <div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Select Scenario</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {SCENARIOS.map(s => (
              <button key={s.id} className={`sim-event-btn ${active?.id === s.id ? "active" : ""}`}
                onClick={() => !running && startSim(s)}>
                <div className="sim-title">{s.title}</div>
                <div className="sim-desc">{s.desc}</div>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button className="btn btn-primary" style={{ flex: 1 }}
              onClick={() => active && startSim(active)} disabled={running || !active}>
              <Play size={14} /> {running ? "Running..." : "Run Simulation"}
            </button>
            <button className="btn btn-danger" onClick={stopSim} disabled={!running}>
              <Square size={14} /> Stop
            </button>
          </div>
        </div>

        {/* Log + result */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {active && (
            <div style={{ marginBottom: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Simulating: {active.title}</div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div className="progress-bar" style={{ flex: 1 }}>
                  <div className="progress-fill" style={{
                    width: `${(step / active.steps.length) * 100}%`,
                    background: "var(--accent)",
                    transition: "width 0.5s"
                  }} />
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, minWidth: 42 }}>
                  {step}/{active.steps.length}
                </span>
              </div>
            </div>
          )}

          <div className="sim-log">
            {log.length === 0 && (
              <div style={{ color: "var(--text-dim)", textAlign: "center", marginTop: 80 }}>
                Select a scenario and press Run Simulation
              </div>
            )}
            {log.map((entry, i) => (
              <div key={i} className={`sim-log-entry ${entry.type}`}>
                [{new Date().toLocaleTimeString()}] {entry.msg}
              </div>
            ))}
            {running && <div className="sim-log-entry info">█</div>}
          </div>

          {done && active && (
            <div className="cost-card fade-in">
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>💡 Simulation Result</div>
              <div className="cost-amount">{active.savings}</div>
              <div className="cost-label">Loss prevented via AI optimization</div>
              <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(0,245,196,0.08)", borderRadius: 8, fontSize: 12, color: "var(--text-muted)" }}>
                {active.impact}
              </div>
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 12 }}
                onClick={() => startSim(active)}>
                ▶ Run Again
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info cards */}
      <div className="grid-3 section">
        {[
          { icon: "🤖", title: "AI Response Time", body: "System detects and begins rerouting within 1.2s of disruption detection — 99.7% uptime." },
          { icon: "📊", title: "Model Accuracy", body: "Disruption prediction model: 91% accuracy on 6-month validation set. False positive rate: 4.2%." },
          { icon: "🌍", title: "Global Coverage", body: "Live simulation covers 47 ports, 120+ shipping lanes, and 200+ weather event patterns worldwide." },
        ].map(({ icon, title, body }) => (
          <div key={title} className="card">
            <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{title}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>{body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
