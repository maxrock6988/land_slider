
import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import UserManagement from "../components/UserManagement";
import Predictions from "../components/Predictions";
import Incidents from "../components/Incidents";
import ModelMonitoring from "../components/ModelMonitoring";

import {
  Users,
  Layers,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";

export default function AdminDashboard() {
  const [active, setActive] = useState("Dashboard Overview");

  const stats = [
    {
      icon: Users,
      value: "3,482",
      label: "Registered Users",
      color: "green",
      growth: "+4.2%",
    },
    {
      icon: Layers,
      value: "56",
      label: "Monitored Routes",
      color: "cyan",
    },
    {
      icon: AlertTriangle,
      value: "12",
      label: "High-Risk Zones",
      color: "red",
    },
    {
      icon: AlertTriangle,
      value: "7",
      label: "Active Alerts",
      color: "yellow",
    },
    {
      icon: ClipboardCheck,
      value: "18",
      label: "Pending Verifications",
      color: "purple",
    },
  ];

  return (
    <div className="admin-layout">
      <Sidebar active={active} setActive={setActive} />

      <main className="dashboard-main">
        <Header title={active} />

        <div className="dashboard-content">
          <section className="stats-grid">
            {stats.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </section>

          <section className="dashboard-grid top-grid">
            <UserManagement />
            <Predictions />
          </section>

          <section className="dashboard-grid bottom-grid">
            <Incidents />
            <ModelMonitoring />
          </section>
        </div>
      </main>
    </div>
  );
}
