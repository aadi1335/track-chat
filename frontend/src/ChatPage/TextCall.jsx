import React, { useEffect, useState, useRef } from "react";
import SideBar from "./SideBar";
import OtherSideBar from "./OtherSideBar";
import "../assets/css/text_call_css.css";
import io from "socket.io-client";

const TextCall = () => {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [users, setUsers] = useState([]);
  
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const newSocket = io(`http://${import.meta.env.VITE_API_HOST}:${import.meta.env.VITE_API_PORT}`);
    setSocket(newSocket);

    const userId = `user_${Math.random().toString(36).substr(2, 9)}`;
    const username = `User${Math.floor(Math.random() * 1000)}`;

    newSocket.emit("join-chat", { userId, username });

    newSocket.on("chat-history", setMessages);
    newSocket.on("new-message", (msg) => setMessages(prev => [...prev, msg]));
    newSocket.on("users-update", setUsers);

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (newMessage.trim() && socket) {
      socket.emit("send-message", {
        message: newMessage.trim(),
        userId: socket.id,
        username: "You"
      });
      setNewMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <section className="text-chat-section">
      <SideBar />
      
      <div className="text-chat-container">
        <div className="messages-area">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`message ${msg.userId === socket?.id ? "sent" : "received"}`}
            >
              {/* <div className="message-sender">{msg.username}</div> */}
              {msg.message}
              <div className="message-time">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <div className="no-messages">
              No messages yet. Start the conversation!
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <input
            className="chat-input"
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="send-btn" onClick={sendMessage}>➤</button>
        </div>
      </div>

      <OtherSideBar users={users} />
    </section>
  );
};

export default TextCall;