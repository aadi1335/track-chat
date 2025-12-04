function setupVideoChat(io) {
  // Store connected users for video call
  const connectedUsers = new Map();

  io.on("connection", (socket) => {
    console.log("User connected to video chat:", socket.id);

    socket.on("join-call", (userData) => {
      const { userKey, userInfo } = userData;
      socket.userKey = userKey;
      socket.userInfo = userInfo;
      
      // Add user to connected users
      connectedUsers.set(userKey, {
        socketId: socket.id,
        userInfo: userInfo
      });

      console.log(`User ${userKey} joined video call with socket ID: ${socket.id}`);
      
      // Notify all other users about new user
      socket.broadcast.emit("user-joined", {
        userKey,
        userInfo,
        socketId: socket.id
      });

      // Send list of existing users to the new user
      const existingUsers = Array.from(connectedUsers.entries()).map(([key, data]) => ({
        userKey: key,
        userInfo: data.userInfo,
        socketId: data.socketId
      })).filter(user => user.userKey !== userKey);

      console.log(`Sending ${existingUsers.length} existing users to ${userKey}`);
      socket.emit("existing-users", existingUsers);
    });

    socket.on("offer", (data) => {
      console.log(`Offer from ${socket.userKey} to ${data.targetSocketId}`);
      socket.to(data.targetSocketId).emit("offer", {
        offer: data.offer,
        fromSocketId: socket.id,
        fromUserKey: socket.userKey,
        fromUserInfo: socket.userInfo
      });
    });

    socket.on("answer", (data) => {
      console.log(`Answer from ${socket.userKey} to ${data.targetSocketId}`);
      socket.to(data.targetSocketId).emit("answer", {
        answer: data.answer,
        fromSocketId: socket.id,
        fromUserKey: socket.userKey
      });
    });

    socket.on("ice-candidate", (data) => {
      console.log(`ICE candidate from ${socket.userKey} to ${data.targetSocketId}`);
      socket.to(data.targetSocketId).emit("ice-candidate", {
        candidate: data.candidate,
        fromSocketId: socket.id,
        fromUserKey: socket.userKey
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected from video chat:", socket.id, "User Key:", socket.userKey);
      if (socket.userKey) {
        connectedUsers.delete(socket.userKey);
        socket.broadcast.emit("user-left", {
          userKey: socket.userKey,
          socketId: socket.id
        });
      }
    });
  });

  return io;
}

module.exports = setupVideoChat;