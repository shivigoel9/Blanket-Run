import SmartAllocation from "../components/SmartAllocation";
import {
  Package,
  Building2,
  Heart,
  Truck,
  TrendingUp
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const stats = [
  { title: "Total Blankets", value: "2,450", change: "+12%", icon: Package },
  { title: "Registered Shelters", value: "48", change: "+8%", icon: Building2 },
  { title: "Total Donations", value: "₹1,25,000", change: "+18%", icon: Heart },
  { title: "Pending Deliveries", value: "26", change: "+5%", icon: Truck }
];

const chartData = [
  { day: "Mon", donations: 120 },
  { day: "Tue", donations: 180 },
  { day: "Wed", donations: 150 },
  { day: "Thu", donations: 250 },
  { day: "Fri", donations: 210 },
  { day: "Sat", donations: 320 },
  { day: "Sun", donations: 280 }
];

const requests = [
  { shelter: "Hope Foundation", city: "Kanpur", blankets: 150, priority: "High" },
  { shelter: "Helping Hands", city: "Lucknow", blankets: 100, priority: "Medium" },
  { shelter: "Care Home", city: "Unnao", blankets: 200, priority: "High" }
];

export default function Dashboard() {
  return (
    <div>
      <div className="welcome-banner">
        <h1>Welcome to Blanket Run ❄</h1>
        <p>Making winter safer, warmer and better for everyone.</p>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="stat-card" key={item.title}>
              <Icon className="stat-icon" size={28} />
              <h3>{item.title}</h3>
              <h2>{item.value}</h2>
              <span style={{ color: "green" }}>
                <TrendingUp size={14} /> {item.change} this week
              </span>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <h2>Weekly Donations</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="donations"
                  stroke="#2563eb"
                  fill="#93c5fd"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <h2>Inventory Status</h2>
          <h1>2,450</h1>
          <p>Blankets available</p>
          <br />
          <p>Winter Jackets: 850</p>
          <p>Woollen Socks: 1,200</p>
          <p>Sleeping Bags: 120</p>
        </div>
      </div>

      <div className="panel">
        <h2>Recent Shelter Requests</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Shelter</th>
                <th>City</th>
                <th>Blankets Required</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.shelter}>
                  <td>{request.shelter}</td>
                  <td>{request.city}</td>
                  <td>{request.blankets}</td>
                  <td className={request.priority === "High" ? "high" : "medium"}>
                    {request.priority}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p style={{ marginTop: 15, color: "#64748b", fontSize: 12 }}>
        Demo data for development — not live relief records.
      </p>
      <SmartAllocation />
    </div>

  );
}