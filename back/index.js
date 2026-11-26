const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const path = require("path");
const config = require('./config');
const socketIo = require("socket.io");
const hostname = "0.0.0.0";
const port = process.env.PORT || 5000;
let router = require('./router');
var app = express();

app.get('/health', (req, res) => res.json({ ok: true }));

mongoose.connect(config.db)
.then(() => console.log('Conection successful!'))
.catch((err) => console.error(err));

const server = http.Server(app);
const io = socketIo(server, {
  cors: {
    origin: "http://*:*", //allow all IPs and All ports
  }
})

io.on("connection", (socket) => {
  console.log("Socket, new connection", socket.id);

  socket.on("disconect", () => {
    console.log("🔥: A user disconnected");
  socket.disconnect()
  })
})

app.use(router.init(io));
app.use('/images', express.static(path.join(__dirname, 'images')))


server.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});