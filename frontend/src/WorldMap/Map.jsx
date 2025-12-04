import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "../assets/css/map_css.css";

const Map = ({ region, coords, isReady }) => {
  // Show loading animation until data arrives
  if (!isReady) {
    return (
      <div className="loading">
        <div className="loader">
          <span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </span>
          <div className="base">
            <span></span>
            <div className="face"></div>
          </div>
        </div>
        <div className="longfazers">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    );
  }

  return (
    <section className="map-container">
      <MapContainer
        center={[coords.lat, coords.lon]}
        zoom={6}
        scrollWheelZoom={true}
        className="map"
        zoomControl={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ZoomControl position="bottomright" />

        {/* User Marker */}
        {region?.state && (
          <Marker position={[coords.lat, coords.lon]}>
            <Popup>
              <strong>Your Location:</strong> {region.state}, {region.country}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </section>
  );
};

export default Map;
