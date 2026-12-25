
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Users,
  UserPlus,
  UserCheck,
  UserX,
  ShieldAlert,
} from "lucide-react";

// Centralized user statistics
const stats = {
  newUsers: 126,
  activeUsers: 3198,
  inactiveUsers: 284,
  blockedUsers: 0,
};

const totalUsers = stats.activeUsers + stats.inactiveUsers;

const userData = [
  {
    name: "Active Users",
    value: stats.activeUsers,
    color: "#62e94e",
  },
  {
    name: "Inactive Users",
    value: stats.inactiveUsers,
    color: "#64748b",
  },
];

export default function UserManagement() {
  return (
    <section className="panel user-panel">
      <div className="panel-header">
        <h3>
          <Users className="green-text" size={25} />
          User Data & Management
        </h3>
        <button className="view-btn">View All →</button>
      </div>

      <div className="user-chart-section">
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={userData}
                dataKey="value"
                nameKey="name"
                innerRadius="57%"
                outerRadius="85%"
                paddingAngle={2}
                stroke="none"
              >
                {userData.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="chart-center">
            <Users size={27} className="green-text" />
            <h2>{totalUsers.toLocaleString()}</h2>
            <p>Total Users</p>
          </div>
        </div>

        <div className="user-legend">
          {userData.map((item) => (
            <div className="legend-row" key={item.name}>
              <span
                className="legend-dot"
                style={{ background: item.color }}
              />
              <span>{item.name}</span>
              <strong>{item.value.toLocaleString()}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="user-bottom-stats">
        <div className="mini-stat green">
          <UserPlus size={24} />
          <div>
            <h3>+{stats.newUsers}</h3>
            <p>New Users</p>
          </div>
        </div>

        <div className="mini-stat cyan">
          <UserCheck size={24} />
          <div>
            <h3>{stats.activeUsers.toLocaleString()}</h3>
            <p>Active Users</p>
          </div>
        </div>

        <div className="mini-stat yellow">
          <UserX size={24} />
          <div>
            <h3>{stats.inactiveUsers.toLocaleString()}</h3>
            <p>Inactive Users</p>
          </div>
        </div>

        <div className="mini-stat red">
          <ShieldAlert size={24} />
          <div>
            <h3>{stats.blockedUsers}</h3>
            <p>Blocked Users</p>
          </div>
        </div>
      </div>
    </section>
  );
}
