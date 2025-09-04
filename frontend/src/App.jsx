import { io } from "socket.io-client";
import { useState, useEffect } from "react";

const socket = io("http://localhost:3000");

function App() {
  const [user, setUser] = useState("");
  const [chats, setChats] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const handleConnect = () => {
      console.log("connected to server");
    };

    const handleChatHistory = (data) => {
      setChats(data);
      console.log(data);
    };
    socket.on("connect", handleConnect);
    socket.on("chatHistory", handleChatHistory);
    return () => {
      socket.off("connect", handleConnect);
      socket.off("chatHistory", handleChatHistory);
    };
  }, []);

  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  const handleNameChange = (e) => {
    setUser(e.target.value);
  };

  const sendMessage = () => {
    if (!message.trim() || !user.trim()) return;
    socket.emit("message", { user, message });
    setMessage("");
  };

  return (
    <>
      <div className="border-2 border-gray-600 h-[100px] w-[300px] m-4 p-4 flex-col justify-center items-center">
        <h1 className="mb-2">Initial Details</h1>
        <input
          className="border p-1 w-full"
          type="text"
          onChange={handleNameChange}
          value={user}
          placeholder="Enter username"
        />
      </div>

      <div className="chats border-2 m-4 p-2">
        <h1 className="text-5xl font-extrabold text-center text-blue-900">
          All Chats
        </h1>
        {chats.length === 0 ? (
          <p>No messages yet</p>
        ) : (
          chats.map((chat, idx) => (
            <div key={idx} className="py-1">
              {chat.user === user ? (
                <div className="text-right mx-10">
                  <strong>{chat.user}:</strong> {chat.message}
                </div>
              ) : (
                <div>
                  <strong>{chat.user}:</strong> {chat.message}
                </div>
              )}
            </div>
          ))
        )}
        <hr />
        <div className="m-4 text-center">
          <input
            type="text"
            id="msg"
            onChange={handleChange}
            value={message}
            className="border mx-2 p-1 w-[1000px]"
            placeholder="New shit in Mind? Enter here"
          />
          <button
            onClick={sendMessage}
            className="border rounded-2xl px-3 py-1 text-center bg-blue-500 text-white"
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
