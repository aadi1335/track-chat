function setupTextChat(io) {
  const chatMessages = [];
  const connectedUsers = new Map();

  io.on("connection", (socket) => {
    console.log("User connected to chat:", socket.id);

    socket.on("join-chat", (userData) => {
      const { username, userId } = userData;
      
      socket.userId = userId;
      socket.username = username;
      
      connectedUsers.set(userId, { username, socketId: socket.id });
      
      // Send chat history to new user
      socket.emit("chat-history", chatMessages);
      
      // Notify others
      socket.broadcast.emit("user-joined", { username, userId });
      
      // Send user list
      const users = Array.from(connectedUsers.values());
      io.emit("users-update", users);
    });

    socket.on("send-message", (messageData) => {
      const { message, userId, username } = messageData;
      
      const messageObj = {
        id: Date.now(),
        userId,
        username,
        message,
        timestamp: new Date()
      };

      chatMessages.push(messageObj);
      
      // Keep only last 50 messages
      if (chatMessages.length > 50) {
        chatMessages.shift();
      }

      io.emit("new-message", messageObj);
    });

    socket.on("disconnect", () => {
      if (socket.userId) {
        connectedUsers.delete(socket.userId);
        io.emit("user-left", { 
          userId: socket.userId, 
          username: socket.username 
        });
      }
    });
  });

  return io;
}

module.exports = setupTextChat;