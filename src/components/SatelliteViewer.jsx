import React, { useEffect, useState } from "react";
import { Viewer, Entity } from "resium";
import { Cartesian3, Color } from "cesium";
import * as satellite from "satellite.js";
import tleData from "../data/tle.json";

const SatelliteViewer = () => {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const posArr = tleData.map((sat) => {
        const satrec = satellite.twoline2satrec(sat.tle1, sat.tle2);
        const gmst = satellite.gstime(now);
        const positionEci = satellite.propagate(satrec, now);
        const positionGd = satellite.eciToGeodetic(positionEci.position, gmst);
        const longitude = satellite.degreesLong(positionGd.longitude);
        const latitude = satellite.degreesLat(positionGd.latitude);
        const height = positionGd.height * 1000; // km → meters
        return { name: sat.name, longitude, latitude, height };
      });
      setPositions(posArr);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Viewer full>
      {positions.map((sat, idx) => (
        <Entity
          key={idx}
          name={sat.name}
          position={Cartesian3.fromDegrees(sat.longitude, sat.latitude, sat.height)}
          point={{ pixelSize: 12, color: Color.RED }}
        />
      ))}
    </Viewer>
  );
};

export default SatelliteViewer;
