
import React from "react";
import { BrainCircuit, MapPin } from "lucide-react";

const predictions = [
  {
    location: "Jampui Hills",
    probability: "82%",
    risk: "High",
    status: "Pending",
  },
  {
    location: "Manu - Kanchanpur",
    probability: "67%",
    risk: "Moderate",
    status: "Verified",
  },
  {
    location: "Agartala - Udaipur",
    probability: "28%",
    risk: "Low",
    status: "Monitored",
  },
  {
    location: "Kumarghat",
    probability: "74%",
    risk: "High",
    status: "Pending",
  },
];

export default function Predictions() {
  return (
    <section className="panel prediction-panel">
      <div className="panel-header">
        <h3>
          <BrainCircuit className="green-text" size={25} />
          Recent AI Predictions
        </h3>

        <button className="view-btn">View All →</button>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Location / Route</th>
              <th>Probability</th>
              <th>Risk Level</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {predictions.map((item) => (
              <tr key={item.location}>
                <td>
                  <MapPin size={18} className="location-icon" />
                  {item.location}
                </td>

                <td className="probability">
                  {item.probability}
                </td>

                <td>
                  <span className={`status-badge risk-${item.risk.toLowerCase()}`}>
                    {item.risk}
                  </span>
                </td>

                <td>
                  <span className={`status-badge status-${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
