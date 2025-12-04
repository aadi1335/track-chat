import React, { useEffect, useState } from 'react'
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { LuVideo } from "react-icons/lu";
import { MdOutlineSpatialAudioOff } from "react-icons/md";
import SideBar from './SideBar';
import { Link } from 'react-router-dom';
import { HiMenuAlt3 } from "react-icons/hi";
import '../assets/css/chat_options_css.css'

const ChatOptions = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userKey, setUserKey] = useState();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <section className="chat">
        
        {/* Pass toggle + state */}
        <SideBar 
          isSidebarOpen={isSidebarOpen} 
          toggleSidebar={toggleSidebar} 
        />

        <div className="content">
          
          <div className="options">
            <Link to="/chat/text">
              <div className="option-item">
                <IoChatbubbleEllipsesOutline className='chat-types' size={100}/>
                <span>Text Chat</span>
              </div>
            </Link>

            <Link to="/chat/video">
              <div className="option-item">
                <LuVideo className='chat-types' size={100}/>
                <span>Video Call</span>
              </div>
            </Link>

            <Link to="/chat/audio">
              <div className="option-item">
                <MdOutlineSpatialAudioOff className='chat-types' size={100}/>
                <span>Voice Call</span>
              </div>
            </Link>

            {/* FIXED */}
            <div className="option-item sidebar-toggle" onClick={toggleSidebar}>
              <HiMenuAlt3 className='chat-types' size={100}/>
              <span>Profile & Settings</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ChatOptions
