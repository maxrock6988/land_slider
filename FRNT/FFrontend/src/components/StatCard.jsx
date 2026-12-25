
import React from "react";

export default function StatCard({ icon: Icon, value, label, color, growth }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={29} />
      </div>

      <div className="stat-content">
        <h2>{value}</h2>
        <p>{label}</p>
      </div>

      {growth && <span className="growth">{growth}</span>}
    </div>
  );
}
