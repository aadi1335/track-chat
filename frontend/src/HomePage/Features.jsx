import "../assets/css/features_css.css";
import { AiOutlineGlobal } from "react-icons/ai";
import { FcPrivacy } from "react-icons/fc";
import { IoMdChatboxes } from "react-icons/io";
import { BiSolidHappyHeartEyes } from "react-icons/bi";

const Features = () => {
  return (
    <section className="features-section">
      <h2>Why Choose TrackChat?</h2>
      <p className="features-subtitle">
        Experience seamless global connections with powerful features designed just for you. 
        Whether you want to meet new people, exchange cultures, or simply enjoy casual conversations, 
        TrackChat makes it easy, safe, and exciting to interact with anyone, anywhere in the world.
      </p>

      <div className="features-container">
        <div className="feature-card">
          <AiOutlineGlobal size={100}/>
          <h3>Global Reach</h3>
          <p>Connect with people worldwide and explore diverse cultures instantly.</p>
        </div>

        <div className="feature-card">
          <FcPrivacy size={100}/>
          <h3>Safe & Secure</h3>
          <p>Your privacy is our top priority with end-to-end safety features.</p>
        </div>

        <div className="feature-card">
          <IoMdChatboxes size={100}/>
          <h3>Instant Chat</h3>
          <p>Start chatting in seconds — no complicated setup required.</p>
        </div>

        <div className="feature-card">
          <BiSolidHappyHeartEyes size={100}/>
          <h3>Fun & Interactive</h3>
          <p>Enjoy conversations, meet new friends, and have fun while chatting.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
