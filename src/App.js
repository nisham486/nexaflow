import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DisruptionMonitor from "./pages/DisruptionMonitor";
import SupplierPanel from "./pages/SupplierPanel";
import RouteOptimizer from "./pages/RouteOptimizer";
import InventoryManager from "./pages/InventoryManager";
import AnalyticsPage from "./pages/AnalyticsPage";
import SimulationPanel from "./pages/SimulationPanel";
import ChatAssistant from "./components/Chat/ChatAssistant";
import AlertBanner from "./components/Dashboard/AlertBanner";
import {
  LayoutDashboard, Zap, Factory, Map, Package,
  BarChart3, FlaskConical, MessageSquare, Bell, ChevronRight
} from "lucide-react";
import "./App.css";

const NAV_ITEMS = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/disruptions", label: "Disruptions", icon: Zap },
  { path: "/suppliers", label: "Suppliers", icon: Factory },
  { path: "/routes", label: "Routes", icon: Map },
  { path: "/inventory", label: "Inventory", icon: Package },
  { path: "/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/simulation", label: "Simulation", icon: FlaskConical },
];

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [alertCount, setAlertCount] = useState(4);
  const [collapsed, setCollapsed] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <Router>
      <div className="app-shell">
        {/* Sidebar */}
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
          <div className="sidebar-logo">
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" fill="none">
                <polygon points="20,2 38,11 38,29 20,38 2,29 2,11" fill="none" stroke="#00f5c4" strokeWidth="2"/>
                <polygon points="20,8 32,14 32,26 20,32 8,26 8,14" fill="none" stroke="#00f5c4" strokeWidth="1" opacity="0.5"/>
                <circle cx="20" cy="20" r="4" fill="#00f5c4"/>
                <line x1="20" y1="2" x2="20" y2="8" stroke="#00f5c4" strokeWidth="1.5"/>
                <line x1="20" y1="32" x2="20" y2="38" stroke="#00f5c4" strokeWidth="1.5"/>
                <line x1="2" y1="11" x2="8" y2="14" stroke="#00f5c4" strokeWidth="1.5"/>
                <line x1="32" y1="26" x2="38" y2="29" stroke="#00f5c4" strokeWidth="1.5"/>
                <line x1="38" y1="11" x2="32" y2="14" stroke="#00f5c4" strokeWidth="1.5"/>
                <line x1="8" y1="26" x2="2" y2="29" stroke="#00f5c4" strokeWidth="1.5"/>
              </svg>
            </div>
            {!collapsed && (
              <div className="logo-text">
                <span className="logo-name">NEXAFLOW</span>
                <span className="logo-sub">Supply Intelligence</span>
              </div>
            )}
            <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
              <ChevronRight size={14} style={{ transform: collapsed ? "rotate(0deg)" : "rotate(180deg)", transition: "0.3s" }} />
            </button>
          </div>

          <div className="sidebar-time">
            {!collapsed && <span className="live-dot" />}
            {!collapsed && <span className="time-str">{time.toLocaleTimeString()}</span>}
          </div>

          <nav className="sidebar-nav">
            {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              >
                <Icon size={18} />
                {!collapsed && <span>{label}</span>}
                {!collapsed && path === "/disruptions" && alertCount > 0 && (
                  <span className="nav-badge">{alertCount}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="system-status">
              {!collapsed && <span>System Status</span>}
              <span className="status-dot green" />
            </div>
            {!collapsed && <div className="status-label">All systems nominal</div>}
          </div>
        </aside>

        {/* Main Content */}
        <div className="main-area">
          <AlertBanner />
          <main className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/disruptions" element={<DisruptionMonitor />} />
              <Route path="/suppliers" element={<SupplierPanel />} />
              <Route path="/routes" element={<RouteOptimizer />} />
              <Route path="/inventory" element={<InventoryManager />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/simulation" element={<SimulationPanel />} />
            </Routes>
          </main>
        </div>

        {/* Chat */}
        <button className="chat-fab" onClick={() => setChatOpen(!chatOpen)}>
          <MessageSquare size={22} />
          {!chatOpen && <span className="chat-pulse" />}
        </button>
        {chatOpen && <ChatAssistant onClose={() => setChatOpen(false)} />}
      </div>
    </Router>
  );
}
