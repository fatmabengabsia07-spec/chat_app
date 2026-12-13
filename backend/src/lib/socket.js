import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"], 
    credentials: true,
  },
});


const userSocketMap = {}; 


export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

io.on("connection", (socket) => {
  console.log("✅ Nouveau socket connecté:", socket.id);

  const userId = socket.handshake.query.userId;

  if (userId) {
    userSocketMap[userId] = socket.id;
    console.log("📌 Mapping userId -> socket:", userId);
  }

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("joinGroups", (groupIds) => {
    console.log("🚪 Rejoindre les groupes:", groupIds);
    if (Array.isArray(groupIds)) {
      groupIds.forEach((groupId) => {
        socket.join(groupId);  
        console.log(`➡️ Le socket ${socket.id} a rejoint la room ${groupId}`);
      });
    }
  });

  socket.on("sendGroupMessage", ({ groupId, message }) => {
    if (groupId && message) {
      console.log(`📝 Message dans le groupe ${groupId}: ${message}`);
      io.to(groupId).emit("newGroupMessage", { groupId, message });
    }
  });
  socket.on("deleteMessage", (deletedMessageId) => {
    setMessages((prev) => prev.filter((msg) => msg._id !== deletedMessageId));
  });
  
  socket.on("disconnect", () => {
    console.log("❌ Déconnexion du socket:", socket.id);

    for (const [userId, socketId] of Object.entries(userSocketMap)) {
      if (socketId === socket.id) {
        delete userSocketMap[userId];
        console.log(`📤 Suppression de ${userId} de la map`);
        break;
      }
    }

    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, app, server };
