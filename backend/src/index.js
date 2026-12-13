import express from "express";
import detenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { app,server} from "./lib/socket.js";
import {connectDB} from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import friendRoutes from "./routes/friend.route.js";

import groupRoutes from "./routes/group.routes.js";

detenv.config()
 
const PORT = process.env.PORT 
app.use(express.json({ limit: "10mb" }));  
app.use(express.urlencoded({ limit: "10mb", extended: true })); 

//app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    })
  );
  
app.use("/api/groups", groupRoutes);
  
app.use("/api/auth",authRoutes );
app.use("/api/messages", messageRoutes);
app.use("/api/friends", friendRoutes);
server.listen(PORT, () => {
    console.log('server is running on PORT:', PORT);
    connectDB();
    
})
