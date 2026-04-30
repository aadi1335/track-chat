import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./HomePage/Hero";
import Features from "./HomePage/Features";
import Map from "./WorldMap/Map";
import ChatOptions from "./ChatPage/ChatOptions";
import Help from "./HelpPage/Help";
import Error from "./ErrorPage/Error";
import Footer from "./components/Footer";
import Matching from "./ChatPage/Matching";
import VideoCall from "./ChatPage/VideoCall";
import TextCall from "./ChatPage/TextCall";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";


const AppContent = () => {
  useEffect(() => {
  window.startHomeTour = () => {
    const tour = driver({
      showProgress: true,
      steps: [
        {
          element: "#nav-home",
          popover: {
            title: "Home Button",
            description: "Click here to go back to the homepage.",
            position: "bottom"
          }
        },
        {
          element: "#nav-chat",
          popover: {
            title: "Chat button",
            description: "Redirects you to chat page for various chat option",
            position: "bottom"
          }
        },
        {
          element: "#nav-map",
          popover: {
            title: "Map button",
            description: "Help you cheks users location by key",
            position: "bottom"
          }
        },
        {
          element: "#nav-profile",
          popover: {
            title: "Profile",
            description: "Update your profile anytime",
            position: "bottom"
          }
        },
        {
          element: "#quick-start",
          popover: {
            title: "Start Chat",
            description: "Start chatting instantly with strangers.",
            position: "right"
          }
        }
      ]
    });

    tour.drive();
  };
}, []);


  const addr = useLocation();
  const page = addr.pathname;

  const [userData, setUserData] = useState({
    key: "",
    name: "",
    bio: "",
    logo: "",
    region: null,
    coords: null,
  });

  const [isReady, setIsReady] = useState(false);

  // 🔵 STEP 1 — Wait until sessionStorage.name is not null
  useEffect(() => {
    const intervalId = setInterval(() => {
      const name = sessionStorage.getItem("name");
      const bio = sessionStorage.getItem("bio");
      const logo = sessionStorage.getItem("logo");

      if (name && bio && logo) {
        clearInterval(intervalId);
        console.log("All data found in sessionStorage → calling APIs");
        startAPIs(name, bio, logo);
      }
    }, 300);

    return () => clearInterval(intervalId);
  }, []);

  // 🔵 STEP 2 — Call APIs once sessionStorage values are available
  const startAPIs = async (name, bio, logo) => {
    try {
      // 1️⃣ Fetch user key
      const resKey = await fetch(
        `http://${import.meta.env.VITE_API_HOST}:${
          import.meta.env.VITE_API_PORT
        }/api/trackchat/user_key`
      );
      const keyData = await resKey.json();

      // 2️⃣ Get region (country + state)
      const resRegion = await fetch("https://ipapi.co/json/");
      const regionData = await resRegion.json();

      const region = {
        country: regionData.country_name,
        state: regionData.region,
      };

      // 3️⃣ Get coordinates
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${region.state}, ${region.country}`
      );

      const geo = await geoRes.json();

      const coords = {
        lat: parseFloat(geo[0].lat),
        lon: parseFloat(geo[0].lon),
      };

      // 4️⃣ Save everything to sessionStorage
      sessionStorage.setItem("userKey", keyData.user_key);

      // 5️⃣ Send data to backend
      await fetch(
        `http://${import.meta.env.VITE_API_HOST}:${
          import.meta.env.VITE_API_PORT
        }/api/trackchat/user_data`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key: keyData.user_key,
            name,
            bio,
            logo,
            region,
            coordinates: coords,
          }),
        }
      );

      // 6️⃣ Save to React state so we can pass it as props
      setUserData({
        key: keyData.user_key,
        name,
        bio,
        logo,
        region,
        coords,
      });

      setIsReady(true);
    } catch (e) {
      console.error("API error:", e);
    }
  };

  return (
    <>
      <header>
        <Navbar activePage={page} />
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <section>
                <Hero />
              </section>
              <section>
                <Features />
              </section>
            </>
          }
        />

        <Route path="/Help" element={<Help />} />
        <Route path="/chat" element={<ChatOptions />} />

        {/* 🔵 Matching now receives all required data */}
        <Route path="/chat/text" element={<Matching />} />
        <Route path="/chat/text/call" element={<TextCall />} />

        <Route path="/chat/video" element={<Matching />} />
        <Route path="/chat/video/call" element={<VideoCall />} />

        {/* 🔵 Map also receives location via props */}
        <Route
          path="/Map"
          element={
            <Map
              region={userData.region}
              coords={userData.coords}
              isReady={isReady}
            />
          }
        />

        <Route path="*" element={<Error />} />
      </Routes>

      <footer>
        <Footer />
      </footer>
    </>
  );
};

// Router wrapper
const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
