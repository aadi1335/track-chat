import React from "react";
import { FiCopy } from "react-icons/fi";
import profile from "../assets/img/profile.png";
import "../assets/css/sidebar_css.css";

const OtherSideBar = ({ userData, loading, isSidebarOpen, toggleSidebar }) => {
  
  // Default data when no userData is available
  const defaultData = {
    name: "No User Selected",
    bio: "Enter a client key to see user information",
    logo: profile,
    key: "No Key Available",
    region: {
      country: "Not specified",
      state: "Not specified"
    },
    coordinates: null
  };

  const data = userData || defaultData;
  const isLoading = loading && !userData;

  return (
    <>
      {isSidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}

      <div className={`side-bar other-sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="profile">
          <img
            src={data.logo || profile}
            alt="client-profile-pic"
            className="logo"
            onError={(e) => (e.target.src = profile)}
          />
          <h3 className="username">
            {isLoading ? "Loading..." : data.name}
          </h3>
          <p className="bio">
            {isLoading ? "Fetching user data..." : data.bio}
          </p>
        </div>

        <div className="code">
          <div className="invite-row">
            <input 
              className="data" 
              value={data.key} 
              type="text" 
              readOnly
            />
            {data.key && data.key !== "No Key Available" && (
              <FiCopy 
                size={22} 
                className="copy-icon" 
                onClick={() => navigator.clipboard.writeText(data.key)} 
              />
            )}
          </div>

          <span className="region-display">
            Country: {data.region?.country || "Not specified"}
          </span>
          <span className="region-display">
            State: {data.region?.state || "Not specified"}
          </span>

          {data.coordinates && (
            <span className="region-display">
              Location: {data.coordinates.lat.toFixed(4)}, {data.coordinates.lon.toFixed(4)}
            </span>
          )}

          {!userData && !loading && (
            <div className="no-user-message" style={{
              color: 'white', 
              fontSize: '14px', 
              textAlign: 'center', 
              marginTop: '10px',
              fontStyle: 'italic'
            }}>
              Enter a valid client key to see user information
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default OtherSideBar;