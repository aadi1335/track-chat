import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";
import { MdMyLocation } from "react-icons/md";
import "leaflet/dist/leaflet.css";
import "../assets/css/map_css.css";

const Map = ({ region, coords, isReady }) => {

  const [searchKey, setSearchKey] = useState("");
  const [searchedUser, setSearchedUser] = useState(null);
  const [error, setError] = useState("");

  // Search user by key
  const handleSearch = async () => {
    if (!searchKey.trim()) {
      setError("Please enter a valid key");
      return;
    }

    try {
      const res = await fetch(
        `http://${import.meta.env.VITE_API_HOST}:${import.meta.env.VITE_API_PORT}/api/trackchat/user/${searchKey}`
      );

      if (!res.ok) {
        setError("User not found!");
        setSearchedUser(null);
        return;
      }

      const data = await res.json();
      setSearchedUser(data);
      setError("");

    } catch (err) {
      setError("Server error. Try again.");
      console.log(err);
    }
  };


  // Still loading...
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

      {/* 🔍 SEARCH BOX */}
      <div className="map-search-box">
        <input
          type="text"
          placeholder="Enter user key..."
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
        />
        <button onClick={handleSearch}>
          <MdMyLocation size={28}/>
        </button>
      </div>

      {/* Error Message */}
      {error && <p className="map-error">{error}</p>}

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

        {/* Current User Marker */}
        {region?.state && (
          <Marker position={[coords.lat, coords.lon]}>
            <Popup>
              <strong>Your Location:</strong> <br />
              {region.state}, {region.country}
            </Popup>
          </Marker>
        )}

        {/* 🔥 Searched User Marker */}
        {searchedUser && (
          <Marker
            position={[
              searchedUser.coordinates.lat,
              searchedUser.coordinates.lon,
            ]}
          >
            <Popup>
              <strong>User Key:</strong> {searchedUser.key} <br />
              <strong>Name:</strong> {searchedUser.name} <br />
              <strong>Bio:</strong> {searchedUser.bio} <br />
              <strong>Region:</strong> {searchedUser.region.state},{" "}
              {searchedUser.region.country}
            </Popup>
          </Marker>
        )}

      </MapContainer>
    </section>
  );
};

export default Map;
