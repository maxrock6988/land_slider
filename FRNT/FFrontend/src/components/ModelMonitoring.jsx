
import React, { useState } from "react";
import {
  Cpu,
  Layers,
  Database,
  Activity,
  Clock,
  RefreshCw,
} from "lucide-react";

export default function ModelMonitoring() {
  const [training, setTraining] = useState(false);

  function retrainModel() {
    setTraining(true);

    setTimeout(() => {
      setTraining(false);
      alert("Demo: Model retraining completed!");
    }, 2000);
  }

  return (
    <section className="panel model-panel">
      <div className="panel-header">
        <h3>
          <Cpu className="green-text" size={25} />
          GenAI Model & Training Dataset
        </h3>

        <button className="view-btn">View Details →</button>
      </div>

      <div className="model-info">
        <div className="model-logo">
          <Layers size={46} />
        </div>

        <div className="model-name">
          <h3>RouteSafe-LDM v2.1</h3>
          <p>Landslide Risk Prediction (GenAI)</p>
        </div>

        <span className="active-badge">
          <span /> Active
        </span>
      </div>

      <div className="model-stats">
        <div className="model-stat">
          <Database size={26} />
          <div>
            <h3>1,24,530</h3>
            <p>Training Records</p>
          </div>
        </div>

        <div className="model-stat">
          <Layers size={26} />
          <div>
            <h3>3 Sources</h3>
            <p>Weather · Terrain · Historical</p>
          </div>
        </div>

        <div className="model-stat">
          <Activity size={26} />
          <div>
            <h3>92.6%</h3>
            <p>Model Accuracy</p>
          </div>
        </div>
      </div>

      <div className="training-footer">
        <div className="last-trained">
          <Clock size={18} />
          <span>Last Trained: 22 Dec, 2026</span>
        </div>

        <button
          className="retrain-btn"
          onClick={retrainModel}
          disabled={training}
        >
          <RefreshCw size={17} />
          {training ? "Training..." : "Retrain Model"}
        </button>
      </div>
    </section>
  );
}
