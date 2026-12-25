
import React, { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import UserManagement from "../components/UserManagement";
import Predictions from "../components/Predictions";
import Incidents from "../components/Incidents";
import ModelMonitoring from "../components/ModelMonitoring";

import { getAdminStats } from "../services/api";

import {
  Users,
  Layers,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";

export default function AdminDashboard() {
  const [active, setActive] = useState("Dashboard Overview");

  const [statsData, setStatsData] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    blockedUsers: 0,
    adminUsers: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminStats();
        setStatsData(data);
        setError("");
      } catch (err) {
        console.error("Dashboard Stats Error:", err);
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();

    const interval = setInterval(fetchStats, 10000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      icon: Users,
      value: loading
        ? "..."
        : statsData.totalUsers.toLocaleString(),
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

          {error && (
            <p style={{ color: "red" }}>
              {error}
            </p>
          )}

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
