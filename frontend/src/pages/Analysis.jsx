import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
} from "react-leaflet";
import L from "leaflet";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "leaflet/dist/leaflet.css";
import { getAnalyticsData } from "../api/adminApi";
import toast from "react-hot-toast";

// Priority colors based on priority score
const getPriorityColor = (score) => {
  if (score >= 80) return "red";
  if (score >= 60) return "orange";
  if (score >= 40) return "yellow";
  return "green";
};

// Status colors
const statusColors = {
  RESOLVED: "green",
  IN_PROGRESS: "orange",
  ASSIGNED: "blue",
  REPORTED: "gray",
  ESCALATED: "red",
};

// Issue type colors
const issueTypeColors = {
  ROAD: "#e63946",
  GARBAGE: "#2a9d8f",
  STREET_LIGHT: "#f4a261",
  WATER: "#06d6a0",
  DRAINAGE: "#457b9d",
  ELECTRICITY: "#ffb703",
  OTHER: "#8d99ae",
};

// Custom pin icon generator
function createPinIcon(priorityScore) {
  const color = getPriorityColor(priorityScore);
  return L.divIcon({
    className: "custom-pin",
    html: `
      <div style="
        background:${color};
        width:20px;
        height:20px;
        border-radius:50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 2px solid white;
      "></div>
    `,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [0, -30],
  });
}

export default function Analysis() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [mapData, setMapData] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [mapCenter, setMapCenter] = useState([28.6139, 77.209]); // Delhi default

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      const data = await getAnalyticsData();
      
      setMapData(data.map_data || []);
      setChartData(data.chart_data || []);
      
      // Set map center to first issue location if available
      if (data.map_data && data.map_data.length > 0) {
        const firstIssue = data.map_data[0];
        setMapCenter([firstIssue.latitude, firstIssue.longitude]);
      }
    } catch (error) {
      console.error("Failed to fetch analytics data:", error);
      toast.error("Failed to load analytics data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            <span>Back</span>
          </button>
          <h2 className="text-2xl font-bold">📊 Analysis Dashboard</h2>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-gray-400 py-12">Loading analytics data...</div>
      ) : (
        <>
          {/* Map */}
          <div className="h-[500px] rounded-lg overflow-hidden mb-8 shadow-lg border border-gray-700">
            <MapContainer
              center={mapCenter}
              zoom={12}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {mapData.map((issue) => (
                <Marker
                  key={issue.id}
                  position={[issue.latitude, issue.longitude]}
                  icon={createPinIcon(issue.priority_score)}
                >
                  <Tooltip direction="top" offset={[0, -20]} opacity={1} className="custom-tooltip">
                    <div>
                      <b>{issue.title || issue.description.substring(0, 50)}</b> <br />
                      Type:{" "}
                      <span style={{ color: issueTypeColors[issue.issue_type] }}>{issue.issue_type}</span>
                      <br />
                      Priority:{" "}
                      <span style={{ color: getPriorityColor(issue.priority_score), fontWeight: "bold" }}>
                        {issue.priority_score}
                      </span>
                      <br />
                      Status:{" "}
                      <span style={{ color: statusColors[issue.status], fontWeight: "bold" }}>
                        {issue.status}
                      </span>
                    </div>
                  </Tooltip>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Line Chart */}
          {chartData.length > 0 ? (
            <div className="bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-700">
              <h3 className="text-xl font-semibold mb-4">📈 Issues by Type Over Years</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="year" stroke="#aaa" />
                  <YAxis stroke="#aaa" />
                  <RechartsTooltip contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151", color: "#fff" }} />
                  <Legend />
                  {Object.keys(issueTypeColors).map((type) => (
                    <Line
                      key={type}
                      type="monotone"
                      dataKey={type}
                      stroke={issueTypeColors[type]}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700 text-center">
              <p className="text-gray-400">No chart data available yet. Issues will appear here as they are reported over time.</p>
            </div>
          )}
        </>
      )}

      {/* Tooltip Styling */}
      <style>{`
        .leaflet-tooltip.custom-tooltip {
          background-color: #1e293b;
          color: white;
          border: 1px solid #334155;
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 12px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.4);
        }
      `}</style>
    </div>
  );
}
