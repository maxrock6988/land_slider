
import { useState } from "react";
import { useLocation } from "react-router-dom";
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
  Plus,
  Minus,
  Ticket,
  Circle,
  ArrowRight,
  Mountain,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function RoutePlanner({ from, setFrom, to, setTo, onAnalyze }) {
  return (
    <section className="route-planner">
      <label className="location-field">
        <MapPin className="from-icon" size={21} />

        <div>
          <small>From</small>
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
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
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
      </label>

      <button className="analyze-button" onClick={onAnalyze}>
        <Search size={16} />
        Analyze Route
      </button>
    </section>
  );
}

function RouteMap() {
  return (
    <div className="route-map">
      <svg viewBox="0 0 600 340" preserveAspectRatio="none">
        <rect width="600" height="340" fill="#c6d7b7" />

        <path
          d="M0 100 L100 20 L180 100 L280 15 L360 95 L450 20 L600 110 V340 H0Z"
          fill="#b1cba0"
        />

        <path
          d="M0 175 L120 80 L220 160 L310 75 L410 170 L520 85 L600 160 V340 H0Z"
          fill="#96b486"
        />

        <path
          d="M0 250 L120 170 L230 220 L350 125 L450 200 L550 135 L600 190 V340 H0Z"
          fill="#7f9f6d"
        />

        <path
          d="M0 300 L140 220 L230 260 L360 190 L490 270 L600 210 V340 H0Z"
          fill="#688853"
        />

        <path
          d="M60 115 C100 130 160 125 210 140 S280 170 330 185 S420 205 520 260"
          fill="none"
          stroke="#fff"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M60 115 C100 130 160 125 210 140 S280 170 330 185 S420 205 520 260"
          fill="none"
          stroke="#58bd4f"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M270 165 C300 180 310 180 330 185 S420 205 520 260"
          fill="none"
          stroke="#e7a23b"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      <div className="map-label start-label">Agartala</div>
      <div className="map-label end-label">Jampui Hills</div>

      <div className="map-point point-start" />
      <div className="map-point point-end" />

      <div className="map-warning warning-one">
        <TriangleAlert size={15} />
      </div>

      <div className="map-warning warning-two">
        <TriangleAlert size={15} />
      </div>

      <div className="map-warning warning-three">
        <TriangleAlert size={15} />
      </div>

      <div className="map-zoom">
        <button><Plus size={17} /></button>
        <button><Minus size={17} /></button>
      </div>

      <div className="map-legend">
        <p><span className="low-risk" /> Low Risk</p>
        <p><span className="medium-risk" /> Moderate Risk</p>
        <p><span className="high-risk" /> High Risk</p>
        <p><span className="hotspot-risk" /> Landslide Hotspot</p>
      </div>
    </div>
  );
}

function TravelMode({ selected, setSelected }) {
  const modes = [
    { name: "Train", icon: TrainFront, detail: "Most Preferable" },
    { name: "Car", icon: CarFront },
    { name: "Bus", icon: BusFront },
    { name: "Bike", icon: Bike },
  ];

  return (
    <section className="panel travel-panel">
      <h3><Route size={16} /> Choose Travel Mode</h3>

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

function RouteSummary({ selected }) {
  const times = {
    Train: "4 h 30 min",
    Car: "5 h 10 min",
    Bus: "6 h 00 min",
    Bike: "5 h 45 min",
  };

  return (
    <section className="panel summary-panel">
      <h3><Route size={16} /> Route Summary</h3>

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
        <strong><TriangleAlert size={17} /> High Landslide Risk</strong>

        <p>
          Elevated risk in the Manu – Kanchanpur stretch due to
          heavy rainfall and ground saturation.
        </p>
      </div>
    </section>
  );
}

function Dashboard() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("routesafe-theme") === "dark"
  );

  const [from, setFrom] = useState("Agartala, Tripura");
  const [to, setTo] = useState("Jampui Hills, Tripura");
  const [selected, setSelected] = useState("Train");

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
              onAnalyze={() => alert("Route analysis will be connected to the backend.")}
            />

            <div className="dashboard-grid">
              <RouteMap />

              <TravelMode
                selected={selected}
                setSelected={setSelected}
              />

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
