import React, { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { ...options, headers: { "Content-Type": "application/json", ...options.headers } });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", dosage: "", frequency: "Once a day", instructions: "" });
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    try { setItems(await request("/api/medicines")); setMessage(""); }
    catch (error) { setMessage(error.message); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function submit(event) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      await request(`/api/medicines${editing ? `/${editing}` : ""}`, {
        method: editing ? "PUT" : "POST", body: JSON.stringify(form)
      });
      setForm({ name: "", dosage: "", frequency: "Once a day", instructions: "" });
      setEditing(null); setMessage(editing ? "Medicine updated." : "Medicine added."); await load();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  async function remove(id) {
    try { await request(`/api/medicines/${id}`, { method: "DELETE" }); setMessage("Medicine deleted."); await load(); }
    catch (error) { setMessage(error.message); }
  }
  function edit(item) {
    setEditing(item._id);
    setForm({ name: item.name || "", dosage: item.dosage || "", frequency: item.frequency || "Once a day", instructions: item.instructions || "" });
  }
  return <main>
    <header><p>EXPERIMENT 2 · EXPRESS + MONGODB</p><h1>MediCare REST API</h1><p>Create, read, update, and delete medicine records.</p></header>
    <form onSubmit={submit}>
      <h2>{editing ? "Edit medicine" : "Add medicine"}</h2>
      <label>Name<input required maxLength="100" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}/></label>
      <label>Dosage<input required maxLength="100" value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })}/></label>
      <label>Frequency<input value={form.frequency} onChange={e => setForm({ ...form, frequency: e.target.value })}/></label>
      <label>Instructions<input value={form.instructions} onChange={e => setForm({ ...form, instructions: e.target.value })}/></label>
      <button disabled={busy}>{busy ? "Saving…" : editing ? "Update medicine" : "Add medicine"}</button>
      {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name: "", dosage: "", frequency: "Once a day", instructions: "" }); }}>Cancel edit</button>}
    </form>
    {message && <p role="status">{message}</p>}
    <section><h2>Medicine records</h2>{items.length === 0 ? <p>No records found.</p> : items.map(item => <article key={item._id}>
      <div><b>{item.name}</b><p>{item.dosage} · {item.frequency}</p>{item.instructions && <small>{item.instructions}</small>}</div>
      <div><button type="button" onClick={() => edit(item)}>Edit</button> <button type="button" onClick={() => remove(item._id)}>Delete</button></div>
    </article>)}</section>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
