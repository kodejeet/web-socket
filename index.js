// express , websocket.io ,

import http from "http";
import express from "express";
import path from "path";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// socket io connection here

io.on("connection", (socket) => {
  socket.on("userMsg", (message) => {
    // console.log("A new user has logged in : ", message)

    // broadcast to everyone (including sender)
    io.emit("message", message);
  });

  // console.log("A new user has logged in : ", socket.id);

  socket.on("disconnect", (reason) => {
    console.log("user disconnected:", socket.id, reason);
  });
});

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
  return res.sendFile("./public/index.html");
});

server.listen(8000, () =>
  console.log("the server is running on http://localhost:8000")
);
