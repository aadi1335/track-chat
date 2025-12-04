import React, { useState, useEffect } from "react";
import "../assets/css/profile_css.css";

const Profile = ({ closeModal }) => {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");

  // Load existing data from sessionStorage when component mounts
  useEffect(() => {
    const savedName = sessionStorage.getItem("name");
    const savedBio = sessionStorage.getItem("bio");
    const savedLogo = sessionStorage.getItem("logo");
    
    if (savedName) setUsername(savedName);
    if (savedBio) setBio(savedBio);
    if (savedLogo) setAvatar(savedLogo);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();

    sessionStorage.setItem("name", username);
    sessionStorage.setItem("bio", bio);
    sessionStorage.setItem("logo", avatar);
    console.log(username, bio, avatar);


    
    closeModal();
    
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Customize Profile</h2>
          <p>Update your profile information</p>
        </div>
        
        <button className="close-btn" onClick={closeModal} title="close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="Enter your username" 
            />
          </div>

          <div className="form-group">
            <label>Bio</label>
            <textarea 
              value={bio} 
              onChange={(e) => setBio(e.target.value)} 
              placeholder="Tell something about yourself" 
            />
            <div className="char-count">{bio.length}/150</div>
          </div>

          <div className="form-group">
            <label>Avatar URL</label>
            <input 
              type="text" 
              value={avatar} 
              onChange={(e) => setAvatar(e.target.value)} 
              placeholder="Paste image URL" 
            />
            {avatar && (
              <div className="avatar-preview">
                <p>Preview:</p>
                <img src={avatar} alt="Avatar preview" onError={(e) => e.target.style.display = 'none'} />
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={closeModal} title="cancel changes">Cancel</button>
            <button type="submit" className="save-btn" title="save changes">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;