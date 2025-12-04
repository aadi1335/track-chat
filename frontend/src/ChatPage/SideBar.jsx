import React, { useEffect, useState } from "react";
import { FiCopy } from "react-icons/fi";
import profile from "../assets/img/profile.png"
import { useLocation } from "react-router-dom";
import "../assets/css/sidebar_css.css";

const SideBar = ({ isSidebarOpen, toggleSidebar}) => {

  const [name, setName] = useState(sessionStorage.getItem("name") || "Anonymous User");
  const [bio, setBio] = useState(sessionStorage.getItem("bio") || "This user prefers to stay mysterious.");
  const [logo, setLogo] = useState(sessionStorage.getItem("logo") || profile);
  const [userKey, setUserKey] = useState(sessionStorage.getItem("userKey") || "key Missing🚩");

  useEffect(() => {
      setLogo(sessionStorage.getItem("logo") || profile);
      setName(sessionStorage.getItem("name") || "Anonymous User");
      setBio(sessionStorage.getItem("bio") || "This user prefers to stay mysterious.");
      setUserKey(sessionStorage.getItem("userKey") || "key Missing🚩");
  }, [])

  const { search } = useLocation();
  const params = new URLSearchParams(search);

  return (
    <>
      {isSidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}

      <div className={`side-bar ${isSidebarOpen ? "open" : ""}`}>
        <div className="profile">
          <img
            src={logo}
            alt="profile-pic"
            className="logo"
            onError={(e) => (e.target.src = profile)}
          />
          <h3 className="username">{name}</h3>
          <p className="bio">{bio}</p>
        </div>

        <div className="code">
          <div className="invite-row">
            <input className="data" value={userKey} type="text" readOnly/>

            <FiCopy size={22} className="copy-icon" onClick={() => navigator.clipboard.writeText(userKey)} />
          </div>

          <span className="region-display">
            Region : {params.get("region") || "Random"}
          </span>
        </div>
      </div>
    </>
  );
};

export default SideBar;
