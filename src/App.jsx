
import { useState } from "react";
import {
  BusFront,
  MapPin,
  Clock,
  Users,
  Navigation,
  Activity,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import "./App.css";

const initialRoutes = [
  {
    id: "R001",
    name: "Town Express",
    from: "Railway Station",
    to: "City Hospital",
    bus: "BUS-101",
    delay: 8,
    stops: [
      { name: "Railway Station", time: "10:00 AM" },
      { name: "Main Bus Stand", time: "10:10 AM" },
      { name: "Government College", time: "10:20 AM" },
      { name: "City Hospital", time: "10:30 AM" },
    ],
  },
  {
    id: "R002",
    name: "Market Connector",
    from: "Main Bus Stand",
    to: "Industrial Area",
    bus: "BUS-202",
    delay: 3,
    stops: [
      { name: "Main Bus Stand", time: "10:15 AM" },
      { name: "Central Market", time: "10:25 AM" },
      { name: "Civil Lines", time: "10:35 AM" },
      { name: "Industrial Area", time: "10:45 AM" },
    ],
  },
];

function App() {
  const [routes] = useState(initialRoutes);
  const [selectedRoute, setSelectedRoute] = useState("R001");
  const [reports, setReports] = useState([
    {
      id: 1,
      bus: "BUS-101",
      stop: "Railway Station",
      type: "Bus passed",
      time: "10:08 AM",
    },
    {
      id: 2,
      bus: "BUS-101",
      stop: "Main Bus Stand",
      type: "Bus at stop",
      time: "10:19 AM",
    },
  ]);

  const [stop, setStop] = useState("Railway Station");
  const [reportType, setReportType] = useState("BUS_AT_STOP");
  const [message, setMessage] = useState("");

  const route = routes.find((r) => r.id === selectedRoute);

  function submitReport(e) {
    e.preventDefault();

    const newReport = {
      id: Date.now(),
      bus: route.bus,
      stop,
      type:
        reportType === "BUS_AT_STOP"
          ? "Bus at stop"
          : "Bus passed",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setReports((previous) => [newReport, ...previous]);
    setMessage("Report submitted successfully!");
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <BusFront size={25} />
          </div>
          <div>
            <h2>TownTrack</h2>
            <span>Community Bus Tracker</span>
          </div>
        </div>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#routes">Routes</a>
          <a href="#report">Report Location</a>
        </nav>

        <div className="live-indicator">
          <span className="live-dot"></span>
          Community Powered
        </div>
      </header>

      <main className="container" id="dashboard">
        <section className="hero">
          <div>
            <span className="eyebrow">
              <Activity size={15} /> SMART COMMUNITY TRANSPORT
            </span>
            <h1>
              Your bus.
              <br />
              <span>Your time matters.</span>
            </h1>
            <p>
              Know when your bus is coming. Help your community
              by sharing real-time bus arrival reports.
            </p>
            <a className="primary-btn" href="#routes">
              Explore bus routes <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-visual">
            <div className="circle circle-one"></div>
            <div className="circle circle-two"></div>
            <BusFront size={115} strokeWidth={1.2} />
            <div className="hero-label">
              <span className="live-dot"></span>
              Tracking through community reports
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon blue">
              <BusFront />
            </div>
            <div>
              <h3>02</h3>
              <p>Active Routes</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Users />
            </div>
            <div>
              <h3>{reports.length}</h3>
              <p>Community Reports</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <div>
              <h3>+08 min</h3>
              <p>Sample Bus Delay</p>
            </div>
          </div>
        </section>

        <section className="section" id="routes">
          <div className="section-heading">
            <div>
              <span className="eyebrow">TRANSPORT NETWORK</span>
              <h2>Available Bus Routes</h2>
              <p>Select a route to view its stops and timetable.</p>
            </div>
          </div>

          <div className="route-layout">
            <div className="route-list">
              {routes.map((r) => (
                <button
                  className={`route-card ${
                    selectedRoute === r.id ? "selected" : ""
                  }`}
                  key={r.id}
                  onClick={() => {
                    setSelectedRoute(r.id);
                    setStop(r.stops[0].name);
                    setMessage("");
                  }}
                >
                  <div className="route-card-top">
                    <span className="route-number">{r.id}</span>
                    <span className="route-arrow">
                      <ArrowRight size={17} />
                    </span>
                  </div>
                  <h3>{r.name}</h3>
                  <div className="route-endpoints">
                    <span>{r.from}</span>
                    <ArrowRight size={15} />
                    <span>{r.to}</span>
                  </div>
                  <div className="route-meta">
                    <span>
                      <BusFront size={15} /> {r.bus}
                    </span>
                    <span>
                      <MapPin size={15} /> {r.stops.length} stops
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="timetable">
              <div className="timetable-header">
                <div>
                  <span className="eyebrow">SELECTED ROUTE</span>
                  <h3>{route.name}</h3>
                </div>
                <span className="route-number">{route.id}</span>
              </div>

              <div className="stop-list">
                {route.stops.map((s, index) => (
                  <div className="stop-item" key={s.name}>
                    <div className="stop-marker">
                      <span className={index === 0 ? "active-marker" : ""}>
                        {index + 1}
                      </span>
                      {index !== route.stops.length - 1 && (
                        <div className="stop-line"></div>
                      )}
                    </div>
                    <div className="stop-details">
                      <h4>{s.name}</h4>
                      <p>Scheduled arrival: {s.time}</p>
                    </div>
                    <span className="stop-time">{s.time}</span>
                  </div>
                ))}
              </div>

              <div className="delay-notice">
                <AlertCircle size={18} />
                <span>
                  Demo data: This bus is estimated to be 8 minutes late.
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section report-section" id="report">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HELP YOUR COMMUNITY</span>
              <h2>Report a Bus Location</h2>
              <p>
                Share what you observe to help improve arrival predictions.
              </p>
            </div>
          </div>

          <div className="report-layout">
            <form className="report-form" onSubmit={submitReport}>
              <label>Select bus route</label>
              <select
                value={selectedRoute}
                onChange={(e) => {
                  const newRoute = routes.find(
                    (r) => r.id === e.target.value
                  );
                  setSelectedRoute(e.target.value);
                  setStop(newRoute.stops[0].name);
                  setMessage("");
                }}
              >
                {routes.map((r) => (
                  <option value={r.id} key={r.id}>
                    {r.name} ({r.bus})
                  </option>
                ))}
              </select>

              <label>Select bus stop</label>
              <select
                value={stop}
                onChange={(e) => setStop(e.target.value)}
              >
                {route.stops.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>

              <label>What did you observe?</label>
              <div className="report-options">
                <button
                  type="button"
                  className={
                    reportType === "BUS_AT_STOP" ? "option active" : "option"
                  }
                  onClick={() => setReportType("BUS_AT_STOP")}
                >
                  <MapPin size={19} />
                  Bus is at stop
                </button>
                <button
                  type="button"
                  className={
                    reportType === "BUS_PASSED" ? "option active" : "option"
                  }
                  onClick={() => setReportType("BUS_PASSED")}
                >
                  <CheckCircle2 size={19} />
                  Bus has passed
                </button>
              </div>

              <button className="submit-btn" type="submit">
                <PlusCircle size={19} />
                Submit Bus Report
              </button>

              {message && (
                <p className="success-message">
                  <CheckCircle2 size={17} /> {message}
                </p>
              )}
            </form>

            <div className="community-panel">
              <div className="community-icon">
                <Users size={29} />
              </div>
              <h3>Every report counts.</h3>
              <p>
                Your observation helps other passengers know when
                their bus will arrive. Multiple independent reports
                help improve prediction accuracy.
              </p>
              <div className="community-number">
                <strong>{reports.length}</strong>
                <span>Total reports in this demo session</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">COMMUNITY ACTIVITY</span>
              <h2>Recent Bus Reports</h2>
              <p>Latest reports submitted in this demo session.</p>
            </div>
          </div>

          <div className="reports-table">
            <div className="table-header">
              <span>Bus</span>
              <span>Location</span>
              <span>Report</span>
              <span>Time</span>
            </div>
            {reports.map((r) => (
              <div className="table-row" key={r.id}>
                <strong>{r.bus}</strong>
                <span>{r.stop}</span>
                <span className="report-tag">{r.type}</span>
                <span>{r.time}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="brand">
          <BusFront size={22} />
          <strong>TownTrack</strong>
        </div>
        <p>Powered by people. Built for small towns.</p>
        <span>RBU-HK-28 · Hackathon Prototype</span>
      </footer>
    </div>
  );
}

export default App;
