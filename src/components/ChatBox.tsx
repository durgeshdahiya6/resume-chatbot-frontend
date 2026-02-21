import React, { useState } from "react";

const ChatBox: React.FC = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);

  const handleSend = async () => {
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: query }]);

    try {
      const res = await fetch(`http://127.0.0.1:8000/chat?query=${query}`);
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: "ai", text: data.answer }]);
    } catch (error) {
      setMessages((prev) => [...prev, { sender: "ai", text: "Error: Could not connect to backend." }]);
    }

    setQuery("");
  };

  return (
    <div className="chat-box">
      <h3>Chat with My Resume</h3>
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask something..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default ChatBox;