import React from "react";

const Dashboard = ({ satellites }) => {
  const activeMissions = satellites.length;
  const avgCollisionRisk = (Math.random() * 5).toFixed(2); // mock %
  const revenue = (activeMissions * 1.5).toFixed(2); // million $

  return (
    <div style={{
      position: "absolute",
      top: 20,
      left: 20,
      backgroundColor: "rgba(0,0,0,0.7)",
      color: "white",
      padding: "15px",
      borderRadius: "10px",
      width: "220px",
    }}>
      <h3>Live KPIs</h3>
      <p>Active Missions: {activeMissions}</p>
      <p>Avg Collision Risk: {avgCollisionRisk}%</p>
      <p>Estimated Revenue: ${revenue}M</p>
    </div>
  );
};

export default Dashboard;
