import React, { useState } from "react";

const ChatBox: React.FC = () => {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSend = async () => {
    if (!query) return;

    try {
      // ✅ GET request (backend expects GET, not POST)
      const res = await fetch("http://127.0.0.1:8000/chat?query=" + query);
      const data = await res.json();
      setAnswer(data.answer);
    } catch (error) {
      setAnswer("⚠️ Error: Could not connect to backend.");
    }
  };

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        maxWidth: "600px",
      }}
    >
      <h2 style={{ color: "#2c3e50", marginBottom: "15px" }}>
        💬 AI Chat with Resume
      </h2>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about Durgesh's resume..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleSend}
          style={{
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#ecf0f1",
          borderRadius: "5px",
          minHeight: "50px",
        }}
      >
        <strong>Answer:</strong> {answer}
      </div>
    </div>
  );
};

export default ChatBox;