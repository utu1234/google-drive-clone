// src/components/DashboardStats.jsx
import React from "react";

export default function DashboardStats({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-4">
      <div className="p-4 bg-gray-100 rounded">
        <div className="text-gray-500">Total Files</div>
        <div className="text-xl font-bold">{stats.totalFiles}</div>
      </div>
      <div className="p-4 bg-gray-100 rounded">
        <div className="text-gray-500">Total Storage</div>
        <div className="text-xl font-bold">{stats.totalStorage} MB</div>
      </div>
      <div className="p-4 bg-gray-100 rounded">
        <div className="text-gray-500">Recent Activity</div>
        <div className="text-xl font-bold">{stats.recentActivity}</div>
      </div>
    </div>
  );
}
