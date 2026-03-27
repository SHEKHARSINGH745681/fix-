import React from "react";
import "./Dashboard.css";

function Dashboard({ username, onLogout }) {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Dashboard</h2>
        <ul>
          <li>Home</li>
          <li>Profile</li>
          <li>Settings</li>
          <li onClick={onLogout} className="logout">Logout</li>
        </ul>
      </aside>

      <main className="main-content">
        <header>
          <h1>Welcome, {username}!</h1>
        </header>
        <section className="cards">
          <div className="card">Total Users: 120</div>
          <div className="card">Active Sessions: 45</div>
          <div className="card">New Messages: 5</div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;