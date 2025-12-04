import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import SideBar from './SideBar'
import OtherSideBar from './OtherSideBar'
import { FcEndCall } from "react-icons/fc";
import { FiCamera, FiCameraOff, FiMic, FiMicOff } from "react-icons/fi";
import io from 'socket.io-client';
import "../assets/css/video_call_css.css"

const VideoCall = () => {
  const clientKey = sessionStorage.getItem("clientKey");
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [remoteStreams, setRemoteStreams] = useState(new Map());

  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const socketRef = useRef(null);
  const peerConnectionsRef = useRef(new Map());

  // Initialize
  useEffect(() => {
    const init = async () => {
      // Socket
      socketRef.current = io(`http://${import.meta.env.VITE_API_HOST}:${import.meta.env.VITE_API_PORT}`);
      
      // Camera
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;

      // Socket events
      socketRef.current.on("existing-users", (users) => {
        users.forEach(user => createPeer(user.socketId, user.userKey, true));
      });

      socketRef.current.on("user-joined", (data) => {
        createPeer(data.socketId, data.userKey, false);
      });

      socketRef.current.on("offer", async (data) => {
        const pc = await createPeer(data.fromSocketId, data.fromUserKey, false);
        await pc.setRemoteDescription(data.offer);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socketRef.current.emit("answer", { targetSocketId: data.fromSocketId, answer });
      });

      socketRef.current.on("answer", async (data) => {
        const pc = peerConnectionsRef.current.get(data.fromSocketId);
        if (pc) await pc.setRemoteDescription(data.answer);
      });

      socketRef.current.on("ice-candidate", async (data) => {
        const pc = peerConnectionsRef.current.get(data.fromSocketId);
        if (pc && data.candidate) await pc.addIceCandidate(data.candidate);
      });

      // Join call
      socketRef.current.emit("join-call", { userKey: clientKey, userInfo: {} });
    };

    init();

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
      if (localStreamRef.current) localStreamRef.current.getTracks().forEach(track => track.stop());
      peerConnectionsRef.current.forEach(pc => pc.close());
    };
  }, [clientKey]);

  // Create peer connection
  const createPeer = async (socketId, userKey, isInitiator) => {
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    // Add local tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        pc.addTrack(track, localStreamRef.current);
      });
    }

    // Handle remote stream
    pc.ontrack = (event) => {
      if (event.streams[0]) {
        setRemoteStreams(prev => new Map(prev.set(socketId, {
          stream: event.streams[0],
          userKey: userKey
        })));
      }
    };

    // ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current.emit("ice-candidate", {
          targetSocketId: socketId,
          candidate: event.candidate
        });
      }
    };

    peerConnectionsRef.current.set(socketId, pc);

    // Create offer if initiator
    if (isInitiator) {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socketRef.current.emit("offer", { targetSocketId: socketId, offer });
    }

    return pc;
  };

  // Toggle functions
  const toggleCamera = () => {
    const videoTrack = localStreamRef.current?.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsCameraOn(!isCameraOn);
    }
  };

  const toggleMic = () => {
    const audioTrack = localStreamRef.current?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsMicOn(!isMicOn);
    }
  };

  const endCall = () => {
    localStreamRef.current?.getTracks().forEach(track => track.stop());
    peerConnectionsRef.current.forEach(pc => pc.close());
    socketRef.current?.disconnect();
  };

  return (
    <section className="video-call-section">
      <SideBar />
      
      <div className="video-call-container">
        <div className="main-video-area">
          {/* Remote Videos - Centered */}
          {Array.from(remoteStreams.entries()).map(([socketId, remoteData]) => (
            <div key={socketId} className="remote-video-container">
              <video 
                autoPlay 
                playsInline 
                ref={el => el && (el.srcObject = remoteData.stream)}
                className="remote-video"
              />
            </div>
          ))}
          
          {/* Placeholder */}
          {remoteStreams.size === 0 && (
            <div className="remote-video-placeholder">
              <div className="placeholder-content">
                <div className="loading-spinner"></div>
                <p>Waiting for other users to join...</p>
              </div>
            </div>
          )}

          {/* Local Video - Small corner */}
          <div className="local-video-small">
            <video 
              ref={localVideoRef} 
              autoPlay 
              playsInline 
              muted 
              className="local-video"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="call-controls">
          <button className={`control-btn ${!isMicOn ? 'muted' : ''}`} onClick={toggleMic}>
            {isMicOn ? <FiMic size={24}/> : <FiMicOff size={24}/>}
          </button>
          <button className={`control-btn ${!isCameraOn ? 'muted' : ''}`} onClick={toggleCamera}>
            {isCameraOn ? <FiCamera size={24}/> : <FiCameraOff size={24}/>}
          </button>
          <Link to="/chat" className="control-btn end-call" onClick={endCall}>
            <FcEndCall size={24}/>
          </Link>
        </div>
      </div>

      <OtherSideBar userData={{}} loading={false} />
    </section>
  )
}

export default VideoCall