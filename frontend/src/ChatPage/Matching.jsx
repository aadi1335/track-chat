import React from "react";
import SideBar from "./SideBar";
import OtherSideBar from "./OtherSideBar";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../assets/css/matching_css.css";

const Matching = () => {
  const [userKey, setUserKey] = useState(sessionStorage.getItem("userKey") || "key Missing🚩");
  const [clientKey, setClientKey] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setUserKey(sessionStorage.getItem("userKey") || "key Missing🚩");
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      if (clientKey.length === 15) {
        setLoading(true);
        try {
          const response = await fetch(`http://${import.meta.env.VITE_API_HOST}:${import.meta.env.VITE_API_PORT}/api/trackchat/user/${clientKey}`);
          if (response.ok) {
            const data = await response.json();
            setUserData(data);
            console.log(data);
            sessionStorage.setItem("clientKey", clientKey);
          } else {
            setUserData(null);
            console.log("User not found");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUserData(null);
        } finally {
          setLoading(false);
        }
      } else {
        setUserData(null);
      }
    };

    fetchUserData();
  }, [clientKey]);

  const callURL = `${location.pathname}/call`;

  const getUserCardData = () => {
    return {
      name: sessionStorage.getItem("name") || "User",
      bio: sessionStorage.getItem("bio") || "No bio available",
      logo: sessionStorage.getItem("logo") || "",
      userKey: sessionStorage.getItem("userKey") || "key Missing🚩"
    };
  };

  const userCardData = getUserCardData();

  return (
    <>
      <section className="match-box">
        {/* Desktop Sidebars */}
        <div className="left-sidebar">
          <SideBar />
        </div>

        <div className="chat-area">
          <div className="chat-card">
            <h3>User Found</h3>

            <div className="unique-key">
              <input type="text" className="inp" value={userKey} disabled />
              <input 
                type="text" 
                className="inp" 
                placeholder="xy-123-xyz-123" 
                value={clientKey}
                onChange={(e) => setClientKey(e.target.value)}
                maxLength={15}
              />
            </div>

            <div className="btns">
              <Link 
                to={callURL} 
                className={`btn talk-btn ${!userData ? 'disabled' : ''}`}
                onClick={(e) => !userData && e.preventDefault()}
              >
                Talk
              </Link>

              <button className="btn next-btn">Next User</button>
            </div>
          </div>
        </div>

        <div className="right-sidebar">
          <OtherSideBar userData={userData} loading={loading} />
        </div>

        {/* Mobile Cards */}
        {isMobile && (
          <div className="mobile-cards">
            {/* Card 1: User Information */}
            <div className="mobile-card user-card">
              <h3>My Information</h3>
              {userCardData.logo && (
                <div className="user-logo">
                  <img src={userCardData.logo} alt="User Logo" />
                </div>
              )}
              <div className="user-info">
                <h4>{userCardData.name}</h4>
                <p className="user-bio">{userCardData.bio}</p>
                <div className="user-key">
                  <strong>Key:</strong> {userCardData.userKey}
                </div>
              </div>
            </div>

            {/* Card 2: Chat Area */}
            <div className="mobile-card chat-card-mobile">
              <h3>User Found</h3>

              <div className="unique-key">
                <input type="text" className="inp" value={userKey} disabled />
                <input 
                  type="text" 
                  className="inp" 
                  placeholder="xy-123-xyz-123" 
                  value={clientKey}
                  onChange={(e) => setClientKey(e.target.value)}
                  maxLength={15}
                />
              </div>

              <div className="btns">
                <Link 
                  to={callURL} 
                  className={`btn talk-btn ${!userData ? 'disabled' : ''}`}
                  onClick={(e) => !userData && e.preventDefault()}
                >
                  Talk
                </Link>

                <button className="btn next-btn">Next User</button>
              </div>
            </div>

            {/* Card 3: Client Information */}
            <div className="mobile-card client-card">
              <h3>Client Information</h3>
              {loading ? (
                <div className="loading">Loading...</div>
              ) : userData ? (
                <>
                  {userData.logo && (
                    <div className="client-logo">
                      <img src={userData.logo} alt="Client Logo" />
                    </div>
                  )}
                  <div className="client-info">
                    <h4>{userData.name || "Unknown User"}</h4>
                    <p className="client-bio">{userData.bio || "No bio available"}</p>
                    <div className="client-key">
                      <strong>Key:</strong> {clientKey}
                    </div>
                  </div>
                </>
              ) : (
                <div className="no-client">
                  Enter a valid client key to see information
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Matching;