import React from 'react'
import { Link } from 'react-router-dom'
import "../assets/css/hero_css.css"
import chatImg from "../assets/img/chat1.png"


const Hero = () => {
  return (
    <>
      <section className="hero-container">
        <div className="hero-content">
          <h1>
            Connect With <span>Anyone</span>, Anywhere 
          </h1>
          <p>
            TrackChat lets you meet people from across the globe through random
            chat. Safe, fun, and instant connections at your fingertips.
          </p>
          <Link to='/chat?region=local' className="cta-btn" id='quick-start' title='Talk with strangers'>
            Start Chat
          </Link>
          <button className="cta-btn" id='demo' title='Tour for the website' onClick={() => window.startHomeTour()}
>Start Demo</button>
        </div>

        <div className="hero-image">
          <img
            src={chatImg}
            alt="chat illustration"
          />
        </div>
      </section>
    </>
  )
}

export default Hero
