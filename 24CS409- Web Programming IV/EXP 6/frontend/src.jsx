import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
const API = "http://localhost:5000";
const empty = { name: "", dosage: "", frequency: "Once a day" };

function App() {
  const [form, setForm] = useState(empty);
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  async function load() {
    try {
      const response = await fetch(`${API}/api/medicines`);
      if (!response.ok) throw new Error("Could not load medicines");
      setItems(await response.json());
    } catch (error) { setMessage(error.message); }
  }
  useEffect(() => { load(); }, []);

  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submit(event) {
    event.preventDefault();
    try {
      const response = await fetch(`${API}/api/medicines${editing ? `/${editing}` : ""}`, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Save failed");
      setMessage(editing ? "Medicine updated" : "Medicine added");
      setEditing(null); setForm(empty); await load();
    } catch (error) { setMessage(error.message); }
  }
  async function remove(id) {
    await fetch(`${API}/api/medicines/${id}`, { method: "DELETE" });
    await load();
  }
  function edit(item) { setEditing(item._id); setForm({ name: item.name, dosage: item.dosage, frequency: item.frequency }); }

  return <main>
    <h1>MediCare — Full-Stack CRUD</h1>
    <form onSubmit={submit}>
      <input name="name" value={form.name} onChange={change} placeholder="Medicine name" required />
      <input name="dosage" value={form.dosage} onChange={change} placeholder="Dosage" required />
      <input name="frequency" value={form.frequency} onChange={change} placeholder="Frequency" />
      <button>{editing ? "Update medicine" : "Add medicine"}</button>
    </form>
    {message && <p role="status">{message}</p>}
    <section>{items.map(item => <article key={item._id}>
      <b>{item.name}</b> — {item.dosage}, {item.frequency}
      <button onClick={() => edit(item)}>Edit</button>
      <button onClick={() => remove(item._id)}>Delete</button>
    </article>)}</section>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
