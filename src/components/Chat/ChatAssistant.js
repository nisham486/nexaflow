import React, { useState, useRef, useEffect } from "react";
import { X, Send, Bot } from "lucide-react";

const QUICK = [
  "Which shipments are at risk?",
  "Best route for SHP-001?",
  "Supplier health summary",
  "Stockout warnings?",
];

const RESPONSES = {
  "which shipments are at risk": "📊 Currently **4 shipments** require attention:\n• **SHP-001** (Shanghai→LA) — at-risk, typhoon impact\n• **SHP-003** (Mumbai→Dubai) — delayed 36hrs, Suez tension\n• **SHP-005** (Hamburg→Chicago) — CRITICAL, North Sea storm, $3.1M at risk\n• **SHP-007** (Guangzhou→London) — at-risk, weather event\n\nRecommend: trigger auto-reroute on SHP-005 immediately.",
  "best route for shp-001": "🗺️ Optimized route for **SHP-001** (Shanghai→LA):\n\n**Current:** Shanghai→Tokyo→LA — 11,243km, 18 days, $42,000\n**Optimized:** Shanghai→Northern Pacific→LA — 10,890km, 16 days, $38,500\n\n✅ Saves: **2 days + $3,500** · Risk reduced by **73%**\n\nShall I apply this route now?",
  "supplier health summary": "🏭 Supplier Risk Summary:\n\n🔴 **High Risk (2):** TechCore Electronics (78), IndoTextile (61)\n🟡 **Medium Risk (2):** BrazilAgro (45), Gulf Petroleum (55)\n🟢 **Low Risk (3):** AutoParts GmbH (23), SemiCon Japan (18), NordicSteel (12)\n\nAvg health score: **68/100** — trending down 3pts this week.",
  "stockout warnings": "📦 **2 Critical Stockout Alerts:**\n\n⚠️ **Chicago Central** — 26% fill (2,100/8,000 units)\n→ Stockout in **3 days** · Action: Auto-restock NOW\n\n⚠️ **Dubai Hub** — 20% fill (1,400/7,000 units)\n→ Stockout in **5 days** · Action: Transfer from Rotterdam\n\nEstimated loss if unaddressed: **$890,000**",
};

function getReply(msg) {
  const lower = msg.toLowerCase();
  for (const [key, val] of Object.entries(RESPONSES)) {
    if (lower.includes(key.split(" ")[0]) || key.split(" ").some(w => lower.includes(w))) {
      if (lower.includes(key.split(" ")[0]) && lower.includes(key.split(" ")[1] || key.split(" ")[0])) {
        return val;
      }
    }
  }
  // fuzzy match
  if (lower.includes("risk") || lower.includes("at-risk") || lower.includes("danger")) return RESPONSES["which shipments are at risk"];
  if (lower.includes("route") || lower.includes("shp-001") || lower.includes("optimize")) return RESPONSES["best route for shp-001"];
  if (lower.includes("supplier") || lower.includes("vendor")) return RESPONSES["supplier health summary"];
  if (lower.includes("stock") || lower.includes("inventory") || lower.includes("warehouse")) return RESPONSES["stockout warnings"];
  if (lower.includes("save") || lower.includes("saving") || lower.includes("cost")) return "💰 Total savings today: **$127,000** via AI rerouting.\n\nTop opportunities:\n• Apply SHP-001 optimized route → save $3,500\n• Chicago restock now → prevent $890K stockout\n• SHP-005 reroute → prevent $3.1M cargo loss";
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) return "👋 Hello! I'm **NEXUS**, your AI supply chain assistant.\n\nI can help with:\n• Shipment risk analysis\n• Route optimization\n• Supplier health\n• Inventory alerts\n\nWhat would you like to know?";
  return "🤖 I can help with shipment tracking, route optimization, supplier risk, and inventory management. Try asking:\n• 'Which shipments are at risk?'\n• 'Best route for SHP-001?'\n• 'Stockout warnings?'";
}

export default function ChatAssistant({ onClose }) {
  const [messages, setMessages] = useState([
    { role: "bot", text: "👋 Hi! I'm **NEXUS**, your AI supply chain copilot. Ask me anything about shipments, routes, suppliers, or inventory." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  function send(text) {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(m => [...m, { role: "user", text: msg }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages(m => [...m, { role: "bot", text: getReply(msg) }]);
      setLoading(false);
    }, 800);
  }

  function renderText(text) {
    return text.split("\n").map((line, i) => (
      <span key={i}>
        {line.replace(/\*\*(.*?)\*\*/g, (_, b) => b).split(/\*\*(.*?)\*\*/).map((part, j) =>
          j % 2 === 1 ? <strong key={j}>{part}</strong> : part
        )}
        {i < text.split("\n").length - 1 && <br />}
      </span>
    ));
  }

  return (
    <div className="chat-panel fade-in">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-avatar"><Bot size={16} /></div>
          <div>
            <div className="chat-name">NEXUS AI</div>
            <div className="chat-status">● Online · Supply Intelligence</div>
          </div>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
          <X size={16} />
        </button>
      </div>

      {/* Quick prompts */}
      <div style={{ padding: "8px 12px", display: "flex", gap: 6, flexWrap: "wrap", borderBottom: "1px solid var(--border)" }}>
        {QUICK.map(q => (
          <button key={q} onClick={() => send(q)}
            style={{
              background: "var(--bg-3)", border: "1px solid var(--border)",
              borderRadius: 20, padding: "3px 10px", fontSize: 10, color: "var(--text-muted)",
              cursor: "pointer", fontFamily: "var(--font-body)", whiteSpace: "nowrap"
            }}>
            {q}
          </button>
        ))}
      </div>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg ${m.role}`}>
            <div className="chat-bubble">{renderText(m.text)}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-msg bot">
            <div className="chat-bubble" style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  width: 6, height: 6, borderRadius: "50%", background: "var(--accent)",
                  animation: `pulse 1.2s ${i * 0.2}s infinite`
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask NEXUS anything..."
        />
        <button className="chat-send" onClick={() => send()}>
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}
