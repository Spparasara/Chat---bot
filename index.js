const express = require("express");
const app = express();
const http = require("http");
const cors = require("cors");
const {Server} = require("socket.io");

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors : {
        origin : 'http://localhost:5174',
        methods : ['GET', 'POST'],
    }, 
});

io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);
    socket.on("send-message", (message) => {
        io.emit("received-message", message);
    })
    socket.on("disconnect", () => console.log("User Disconnected"));
});

server.listen(3000, () => console.log("Server running at port 3000"));
