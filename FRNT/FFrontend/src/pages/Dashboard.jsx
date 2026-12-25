import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Dashboard.css";
import {
  MapPin,
  ArrowLeftRight,
  Search,
  TrainFront,
  CarFront,
  BusFront,
  Bike,
  Clock,
  CloudRain,
  TriangleAlert,
  Route,
  Ticket,
  Circle,
  ArrowRight,
  Mountain,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import RouteMap from "../components/RouteMap";

// Route Planner
function RoutePlanner({ from, setFrom, to, setTo, onAnalyze }) {
  return (
    <section className="route-planner">
      <label className="location-field">
        <MapPin className="from-icon" size={21} />

        <div>
          <small>From</small>
          <input value={from} onChange={(e) => setFrom(e.target.value)} />
        </div>
      </label>

      <button
        className="swap-button"
        onClick={() => {
          setFrom(to);
          setTo(from);
        }}
      >
        <ArrowLeftRight size={19} />
      </button>

      <label className="location-field">
        <MapPin className="to-icon" size={21} />

        <div>
          <small>To</small>
          <input value={to} onChange={(e) => setTo(e.target.value)} />
        </div>
      </label>

      <button className="analyze-button" onClick={onAnalyze}>
        <Search size={16} />
        Analyze Route
      </button>
    </section>
  );
}

// Travel Mode
function TravelMode({ selected, setSelected }) {
  const modes = [
    { name: "Train", icon: TrainFront, detail: "Most Preferable" },
    { name: "Car", icon: CarFront },
    { name: "Bus", icon: BusFront },
    { name: "Bike", icon: Bike },
  ];

  return (
    <section className="panel travel-panel">
      <h3>
        <Route size={16} /> Choose Travel Mode
      </h3>

      <div className="travel-options">
        {modes.map((mode) => {
          const Icon = mode.icon;

          return (
            <button
              key={mode.name}
              className={`travel-option ${
                selected === mode.name ? "selected" : ""
              }`}
              onClick={() => setSelected(mode.name)}
            >
              <Icon size={19} />

              <strong>{mode.name}</strong>

              {mode.detail && selected === mode.name && (
                <small>{mode.detail}</small>
              )}

              <span className="radio">
                {selected === mode.name ? (
                  <Circle size={15} fill="currentColor" />
                ) : (
                  <Circle size={15} />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <button
        className="book-button"
        onClick={() => alert("Ticket booking will be connected later.")}
      >
        <Ticket size={17} />
        Book Ticket
      </button>
    </section>
  );
}

// Route Summary
function RouteSummary({ selected }) {
  const times = {
    Train: "4 h 30 min",
    Car: "5 h 10 min",
    Bus: "6 h 00 min",
    Bike: "5 h 45 min",
  };

  return (
    <section className="panel summary-panel">
      <h3>
        <Route size={16} /> Route Summary
      </h3>

      <div className="summary-row">
        <Route size={16} />
        <p>Distance</p>
        <strong>158 km</strong>
      </div>

      <div className="summary-row">
        <Clock size={16} />
        <p>Est. Travel Time</p>
        <strong>{times[selected]}</strong>
      </div>

      <div className="summary-row">
        <CloudRain size={16} />
        <p>Weather (Route)</p>
        <strong>Heavy Rain</strong>
      </div>

      <div className="summary-row">
        <TriangleAlert size={16} />
        <p>Landslide Risk</p>
        <strong className="risk-badge">High (62%)</strong>
      </div>
    </section>
  );
}

// Risk Analysis
function RiskAnalysis() {
  return (
    <section className="panel risk-analysis">
      <div className="risk-heading">
        <Mountain size={23} color="#658943" />

        <div>
          <h3>Risk Analysis</h3>
          <p>Based on weather, terrain and historical landslide data.</p>
        </div>
      </div>

      <div className="risk-alert">
        <strong>
          <TriangleAlert size={17} /> High Landslide Risk
        </strong>

        <p>
          Elevated risk in the Manu – Kanchanpur stretch due to heavy rainfall
          and ground saturation.
        </p>
      </div>
    </section>
  );
}

// Main Dashboard
function Dashboard() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("routesafe-theme") === "dark",
  );

  const [from, setFrom] = useState("Agartala, Tripura");
  const [to, setTo] = useState("Jampui Hills, Tripura");
  const [selected, setSelected] = useState("Train");
  const [analyzeTrigger, setAnalyzeTrigger] = useState(0);
  const location = useLocation();
  const section = location.pathname.split("/")[2];

  function toggleTheme(value) {
    setDarkMode(value);

    localStorage.setItem("routesafe-theme", value ? "dark" : "light");
  }

  return (
    <div className={`dashboard ${darkMode ? "dark" : "light"}`}>
      <Sidebar />

      <main className="dashboard-main">
        <Header darkMode={darkMode} setDarkMode={toggleTheme} />

        {!section || section === "plan-journey" ? (
          <>
            <RoutePlanner
              from={from}
              setFrom={setFrom}
              to={to}
              setTo={setTo}
              onAnalyze={() => setAnalyzeTrigger((prev) => prev + 1)}
            />

            <div className="dashboard-grid">
              <RouteMap from={from} to={to} analyzeTrigger={analyzeTrigger} />

              <TravelMode selected={selected} setSelected={setSelected} />

              <RouteSummary selected={selected} />
            </div>

            <RiskAnalysis />
          </>
        ) : (
          <section className="panel placeholder-panel">
            <h2>{section.replaceAll("-", " ")}</h2>

            <p>This section will be connected to your backend later.</p>

            <button className="analyze-button">
              Explore <ArrowRight size={16} />
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
