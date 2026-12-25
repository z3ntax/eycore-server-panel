import React, { useState } from "react";
import {
  LayoutDashboard, Users, Terminal, Boxes, ShieldCheck,
  Ban, Settings, Activity, Cpu, HardDrive, Wifi,
  Search, Bell, Play, RotateCcw, Square, ChevronRight,
  Server, Clock, Menu, X, Send
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Players", icon: Users },
  { name: "Live Console", icon: Terminal },
  { name: "Resources", icon: Boxes },
  { name: "Whitelist", icon: ShieldCheck },
  { name: "Bans", icon: Ban },
  { name: "Settings", icon: Settings }
];

const initialPlayers = [
  { id: 1, name: "Alex Morgan", ping: 32, license: "license:demo001", discord: "Alex#0001", ip: "192.0.2.10" },
  { id: 2, name: "John Smith", ping: 48, license: "license:demo002", discord: "John#0002", ip: "192.0.2.20" },
  { id: 3, name: "Michael Brown", ping: 26, license: "license:demo003", discord: "Mike#0003", ip: "192.0.2.30" }
];

const initialResources = [
  { name: "ox_lib", status: "Started" },
  { name: "ox_inventory", status: "Started" },
  { name: "es_extended", status: "Started" },
  { name: "ox_target", status: "Started" },
  { name: "eycore_core", status: "Started" },
  { name: "eycore_jobs", status: "Stopped" }
];

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [players] = useState(initialPlayers);
  const [resources, setResources] = useState(initialResources);
  const [search, setSearch] = useState("");
  const [command, setCommand] = useState("");
  const [logs, setLogs] = useState([
    "[SYSTEM] Eycore Server Panel initialized.",
    "[INFO] Waiting for FiveM connection...",
    "[INFO] Frontend demo mode enabled."
  ]);
  const [mobileOpen, setMobileOpen] = useState(false);

  const runCommand = () => {
    if (!command.trim()) return;
    setLogs(old => [...old, `> ${command}`, "[INFO] Demo mode: command not sent to server."]);
    setCommand("");
  };

  const toggleResource = (name) => {
    setResources(old => old.map(r =>
      r.name === name ? { ...r, status: r.status === "Started" ? "Stopped" : "Started" } : r
    ));
  };

  const filteredPlayers = players.filter(p =>
    `${p.name} ${p.id} ${p.license}`.toLowerCase().includes(search.toLowerCase())
  );

  const statCards = [
    { label: "Players Online", value: players.length, icon: Users, color: "purple" },
    { label: "Resources", value: resources.length, icon: Boxes, color: "blue" },
    { label: "Server Uptime", value: "00:00:00", icon: Clock, color: "green" },
    { label: "Server Status", value: "Offline", icon: Activity, color: "red" }
  ];

  return (
    <div className="app">
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">E</div>
          <div>
            <h2>EYCORE</h2>
            <span>SERVER MANAGEMENT</span>
          </div>
          <button className="close-mobile" onClick={() => setMobileOpen(false)}><X /></button>
        </div>

        <div className="nav-label">MAIN MENU</div>
        <nav>
          {navigation.map(item => (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => { setPage(item.name); setMobileOpen(false); }}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
              {page === item.name && <ChevronRight size={16} className="nav-arrow" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="connection-indicator">
            <span className="status-dot red-dot" />
            <div><b>Server Offline</b><small>Not connected</small></div>
          </div>
          <div className="version">EYCORE PANEL v1.0.0</div>
        </div>
      </aside>

      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu /></button>
            <div>
              <div className="breadcrumb">EYCORE <span>/</span> {page.toUpperCase()}</div>
              <h1>{page}</h1>
            </div>
          </div>
          <div className="top-actions">
            <div className="admin-chip"><span className="admin-avatar">A</span><span>Administrator</span></div>
            <button className="icon-button"><Bell size={18} /></button>
          </div>
        </header>

        <div className="content">
          {page === "Dashboard" && <>
            <div className="welcome">
              <div><h2>Welcome to Eycore Panel</h2><p>Manage and monitor your FiveM server.</p></div>
              <div className="server-tag"><span className="status-dot red-dot" /> SERVER OFFLINE</div>
            </div>

            <div className="stats-grid">
              {statCards.map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className={`stat-icon ${s.color}`}><s.icon size={21} /></div>
                  <div><span>{s.label}</span><strong>{s.value}</strong></div>
                  <div className="stat-decoration"><s.icon size={55} /></div>
                </div>
              ))}
            </div>

            <div className="dashboard-grid">
              <section className="panel server-panel">
                <div className="panel-heading"><div><h3>Server Information</h3><p>Your server overview</p></div><Server size={20} /></div>
                <div className="server-info">
                  <div><span>Server Name</span><b>Eycore Roleplay</b></div>
                  <div><span>Server Status</span><b className="red-text">Offline</b></div>
                  <div><span>Players</span><b>{players.length} / 64</b></div>
                  <div><span>Game</span><b>FiveM</b></div>
                  <div><span>Framework</span><b>ESX / QBCore</b></div>
                </div>
                <div className="server-actions">
                  <button className="action-button green-button" disabled><Play size={15} /> Start</button>
                  <button className="action-button" disabled><RotateCcw size={15} /> Restart</button>
                  <button className="action-button danger-button" disabled><Square size={15} /> Stop</button>
                </div>
                <p className="demo-note">Server controls will activate after backend integration.</p>
              </section>

              <section className="panel">
                <div className="panel-heading"><div><h3>System Resources</h3><p>Server performance</p></div><Activity size={20} /></div>
                {[
                  { label: "CPU Usage", value: "—", icon: Cpu },
                  { label: "Memory Usage", value: "—", icon: HardDrive },
                  { label: "Network", value: "—", icon: Wifi }
                ].map(item => <div className="resource-meter" key={item.label}>
                  <div><span><item.icon size={15} /> {item.label}</span><b>{item.value}</b></div>
                  <div className="meter-track"><div /></div>
                </div>)}
                <p className="demo-note">Waiting for server telemetry.</p>
              </section>
            </div>

            <section className="panel activity-panel">
              <div className="panel-heading"><div><h3>Recent Activity</h3><p>Latest panel events</p></div><Activity size={20} /></div>
              {logs.slice(-4).reverse().map((log, i) => <div className="activity-row" key={i}><span className="activity-bullet" /><span>{log}</span></div>)}
            </section>
          </>}

          {page === "Players" && <section className="panel">
            <div className="panel-heading"><div><h3>Player Management</h3><p>View connected players and identifiers</p></div><Users /></div>
            <div className="search-box"><Search size={17} /><input placeholder="Search players..." value={search} onChange={e => setSearch(e.target.value)} /></div>
            <div className="table-wrap"><table>
              <thead><tr><th>ID</th><th>PLAYER</th><th>PING</th><th>LICENSE</th><th>DISCORD</th><th>IP ADDRESS</th></tr></thead>
              <tbody>{filteredPlayers.map(p => <tr key={p.id}>
                <td>#{p.id}</td><td><b>{p.name}</b></td><td>{p.ping} ms</td>
                <td className="muted">{p.license}</td><td>{p.discord}</td><td>{p.ip}</td>
              </tr>)}</tbody>
            </table></div>
            <p className="demo-note">Demo player data only. Real player IP addresses and identifiers require secure server-side integration and admin permissions.</p>
          </section>}

          {page === "Live Console" && <section className="panel">
            <div className="panel-heading"><div><h3>Live Console</h3><p>Server console output</p></div><Terminal /></div>
            <div className="console-window">
              <div className="console-top"><span>EYCORE SERVER CONSOLE</span><span className="red-text">DISCONNECTED</span></div>
              {logs.map((line, i) => <div className="console-line" key={i}>{line}</div>)}
            </div>
            <div className="command-box"><input value={command} onChange={e => setCommand(e.target.value)} onKeyDown={e => e.key === "Enter" && runCommand()} placeholder="Console commands (demo only)..." /><button onClick={runCommand}><Send size={16} /> Send</button></div>
            <p className="demo-note">Commands are not sent to FiveM until the backend is connected.</p>
          </section>}

          {page === "Resources" && <section className="panel">
            <div className="panel-heading"><div><h3>Resource Manager</h3><p>Manage server resources</p></div><Boxes /></div>
            <div className="table-wrap"><table><thead><tr><th>RESOURCE</th><th>STATUS</th><th>ACTION</th></tr></thead>
              <tbody>{resources.map(r => <tr key={r.name}><td><b>{r.name}</b></td><td><span className={`resource-status ${r.status === "Started" ? "started" : "stopped"}`}>{r.status}</span></td><td><button className="small-action" onClick={() => toggleResource(r.name)}>{r.status === "Started" ? "Stop" : "Start"}</button></td></tr>)}</tbody>
            </table></div>
            <p className="demo-note">Resource actions currently change demo state only.</p>
          </section>}

          {page === "Whitelist" && <section className="panel">
            <div className="panel-heading"><div><h3>Whitelist Management</h3><p>Manage server access applications</p></div><ShieldCheck /></div>
            <div className="empty-state"><ShieldCheck size={38} /><h3>No applications yet</h3><p>Whitelist applications will appear here after backend integration.</p></div>
          </section>}

          {page === "Bans" && <section className="panel">
            <div className="panel-heading"><div><h3>Ban Management</h3><p>Manage banned players</p></div><Ban /></div>
            <div className="empty-state"><Ban size={38} /><h3>No bans to display</h3><p>Ban records will appear here after backend integration.</p></div>
          </section>}

          {page === "Settings" && <section className="panel">
            <div className="panel-heading"><div><h3>Panel Settings</h3><p>Configuration and information</p></div><Settings /></div>
            <div className="server-info">
              <div><span>Panel Name</span><b>Eycore Server Panel</b></div>
              <div><span>Version</span><b>1.0.0</b></div>
              <div><span>Frontend</span><b>React + Vite</b></div>
              <div><span>Backend</span><b>Not connected</b></div>
            </div>
          </section>}
          <footer>EYCORE DEVELOPMENT <span>•</span> SERVER MANAGEMENT PANEL</footer>
        </div>
      </main>
    </div>
  );
}
