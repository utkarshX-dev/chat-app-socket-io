import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  user: String,
  message: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Messages = mongoose.model("Message", messageSchema);
export default Messages;
