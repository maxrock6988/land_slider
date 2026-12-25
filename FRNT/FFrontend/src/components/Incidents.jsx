
import React from "react";
import { AlertTriangle } from "lucide-react";

const incidents = [
  {
    id: "RS-1054",
    location: "Jampui Hills",
    issue: "Landslide (Minor)",
    reported: "24 Dec, 10:24 AM",
    status: "Under Review",
  },
  {
    id: "RS-1053",
    location: "Manu",
    issue: "Road Blockage",
    reported: "24 Dec, 09:10 AM",
    status: "Assigned",
  },
  {
    id: "RS-1052",
    location: "Kanchanpur",
    issue: "Slope Failure",
    reported: "23 Dec, 06:47 PM",
    status: "In Progress",
  },
  {
    id: "RS-1051",
    location: "Agartala Bypass",
    issue: "Rockfall",
    reported: "23 Dec, 03:20 AM",
    status: "Resolved",
  },
];

export default function Incidents() {
  return (
    <section className="panel incident-panel">
      <div className="panel-header">
        <h3>
          <AlertTriangle className="yellow-text" size={25} />
          Active Incidents / Reports
        </h3>

        <button className="view-btn">View All →</button>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>#ID</th>
              <th>Location</th>
              <th>Issue</th>
              <th>Reported At</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {incidents.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.location}</td>
                <td>{item.issue}</td>
                <td>{item.reported}</td>

                <td>
                  <span
                    className={`status-badge incident-${item.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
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
