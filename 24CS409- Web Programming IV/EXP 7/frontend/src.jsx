import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { io } from "socket.io-client";
import "./style.css";

const socket = io("http://localhost:5000");

function App() {
  const [sender, setSender] = useState("Patient");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(socket.connected);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onHistory = history => setMessages(history);
    const onBroadcast = message => setMessages(current => [...current, message].slice(-50));
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("chat:history", onHistory);
    socket.on("chat:broadcast", onBroadcast);
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("chat:history", onHistory);
      socket.off("chat:broadcast", onBroadcast);
    };
  }, []);

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    socket.emit("chat:message", { sender, text });
    setText("");
  }

  return <main>
    <h1>MediCare Live Board</h1>
    <p className={connected ? "online" : "offline"}>{connected ? "Connected" : "Disconnected"}</p>
    <form onSubmit={submit}>
      <input value={sender} onChange={event => setSender(event.target.value)} placeholder="Name" />
      <input value={text} onChange={event => setText(event.target.value)} placeholder="Write an announcement" required />
      <button>Send</button>
    </form>
    <section>{messages.map(message => <article key={message.id}>
      <b>{message.sender}</b><time>{new Date(message.time).toLocaleTimeString()}</time>
      <p>{message.text}</p>
    </article>)}</section>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
