import React from "react";
import "./Admin.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">Admin</h2>

      <ul>
        <li>Dashboard</li>
        <li>Students</li>
        <li>Courses</li>
        <li>Applications</li>
        <li>Reports</li>
        <li>Admin Management</li>
        <li>Settings</li>
      </ul>

    </div>
  );
}

export default Sidebar;