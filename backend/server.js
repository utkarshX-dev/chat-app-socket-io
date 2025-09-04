import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import Messages from "./models/chatModel.js";

const app = express();
const PORT = 3000;

mongoose.connect("mongodb://127.0.0.1:27017/chatapp", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:5173" },
});

app.get("/", (req, res) => {
    res.send("Hello World!");
});

io.on("connection", async (socket) => {
    console.log("A user connected:", socket.id);

    // Send chat history when a user connects
    const allChats = await Messages.find({}).sort({ createdAt: 1 });
    socket.emit("chatHistory", allChats);

    // Handle incoming messages
    socket.on("message", async ({ user, message }) => {
        if (!user || !message) return;

        const newMsg = new Messages({ user, message });
        await newMsg.save();

        const updatedChats = await Messages.find({}).sort({ createdAt: 1 });
        io.emit("chatHistory", updatedChats);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
