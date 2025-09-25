import React, { useState } from "react";
import SatelliteViewer from "./components/SatelliteViewer";
import Dashboard from "./components/Dashboard";
import tleData from "./data/tle.json";

function App() {
  const [satellites] = useState(tleData);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <SatelliteViewer />
      <Dashboard satellites={satellites} />
    </div>
  );
}

export default App;
