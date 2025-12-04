import React, { useState, useEffect } from 'react'
import { FaUser } from 'react-icons/fa'
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineClose } from "react-icons/md";
import { Link } from 'react-router-dom';
import Profile from './Profile';
import "../assets/css/navbar_css.css"

const Navbar = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [forceProfileOpen, setForceProfileOpen] = useState(false);

  // Check if profile data is complete
  const isProfileComplete = () => {
    const name = sessionStorage.getItem("name");
    const bio = sessionStorage.getItem("bio");
    const logo = sessionStorage.getItem("logo");
    
    return name && name.trim() !== "" && 
           bio && bio.trim() !== "" && 
           logo && logo.trim() !== "";
  };

  // Check profile completion on component mount
  useEffect(() => {
    if (!isProfileComplete()) {
      setForceProfileOpen(true);
      setProfileOpen(true);
    }
  }, []);

  const handleProfileClick = () => {
    setProfileOpen(true);
  };

  const handleCloseModal = () => {
    // Check if all fields are filled before allowing close
    if (isProfileComplete()) {
      setProfileOpen(false);
      setForceProfileOpen(false);
    } else {
      alert("Please fill all profile fields (Username, Bio, and Avatar URL) before closing!");
    }
  };

  return (
    <>
      <div className='nav-container'>
        <div className="logo">Track & Chat</div>

        {/* Links */}
        <div className={`links ${isOpen ? "active" : ""}`}>
          <ul>
            <li><Link to='/' className={props.activePage === "/" ? "active-comp" : "routes"} >Home</Link></li>
            <li><Link to='/Map' className={props.activePage === "/Map" ? "active-comp" : "routes"}>Map</Link></li>
            <li><Link to='/chat' className={props.activePage.startsWith("/chat") ? "active-comp" : "routes"}>Chat</Link></li>
            <li><Link to='/My-contacts' className={props.activePage === "/My-contacts" ? "active-comp" : "routes"}>MyContacts</Link></li>
            <li><Link to='/Help' className={props.activePage === "/Help" ? "active-comp" : "routes"}>Help</Link></li>
            <li className="mobile-user">
              <FaUser size={22} onClick={() => {
                handleProfileClick(); 
                setIsOpen(!isOpen);
              }}/>
            </li>
          </ul>
        </div>

        {/* Desktop user icon */}
        <div className="user-profile" title='User Profile' onClick={handleProfileClick}>
          <FaUser size={22}/>
        </div>

        {/* Hamburger icon */}
        <div className="ham-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen? <MdOutlineClose size={26} color='white'/> : <GiHamburgerMenu size={26} color='white'/>}
        </div>
      </div>

      {isProfileOpen && (
        <Profile closeModal={handleCloseModal}/>
      )}
    </>
  )
}

export default Navbar