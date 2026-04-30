const express = require("express");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Create single Socket.IO instance
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Import and setup both text chat and video chat with the same io instance
const setupTextChat = require("./text-chat.js");
const setupVideoChat = require("./video-chat.js");

setupTextChat(io);
setupVideoChat(io);

// ---- Your existing APIs remain the same ----
app.get("/api/trackchat/user_key", (req, res) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  let count = 0;

  for (let i = 0; i < 12; i++) {
    if (count === 3) {
      result += "-" + chars[Math.floor(Math.random() * chars.length)];
      count = 0;
    } else {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    count++;
  }

  res.json({ user_key: result });
});

let allUserData = [];

app.post("/api/trackchat/user_data", (req, res) => {
  const { key, region, name, bio, logo, coordinates } = req.body;

  if (!key) {
    return res.status(400).json({ error: "User key is required" });
  }

  const userObject = { key, region, name, bio, logo, coordinates };
  allUserData.push(userObject);

  console.log(allUserData);

  res.json({
    message: "User added successfully",
    TotalUsers: allUserData.length,
    user: userObject
  });
});

app.get("/api/trackchat/display/all_user_data", (req, res) => {
  res.json(allUserData);
});

app.get("/api/trackchat/user/:key", (req, res) => {
  const userKey = req.params.key;

  const user = allUserData.find((u) => u.key === userKey);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

// ---- Start Server ----
const HOST = "192.168.11.37";
const PORT = 5000;
server.listen(PORT, HOST, () => {
  console.log(`Server started at http://${HOST}:${PORT}`);
});