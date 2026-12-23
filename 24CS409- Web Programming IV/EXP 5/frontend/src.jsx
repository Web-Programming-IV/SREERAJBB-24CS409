import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
const API = "http://localhost:5000";
const empty = { name: "", dosage: "", type: "", startDate: "", endDate: "", reminderTime: "", instructions: "" };
function App() {
  const [form, setForm] = useState(empty); const [errors, setErrors] = useState({}); const [message, setMessage] = useState(""); const [items, setItems] = useState([]); const [busy, setBusy] = useState(false);
  async function load() { try { const r = await fetch(`${API}/api/medicines`); if (!r.ok) throw new Error("Unable to load saved medicines"); setItems(await r.json()); } catch (e) { setMessage(e.message); } }
  useEffect(() => { load(); }, []);
  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter the medicine name";
    if (!form.dosage.trim()) next.dosage = "Enter the dosage";
    if (!form.type) next.type = "Select a medicine type";
    if (!form.startDate) next.startDate = "Choose a start date";
    if (!form.endDate) next.endDate = "Choose an end date";
    if (form.startDate && form.endDate && form.endDate < form.startDate) next.endDate = "End date must be on or after start date";
    if (!form.reminderTime) next.reminderTime = "Choose a reminder time";
    if (form.instructions.length > 300) next.instructions = "Use 300 characters or fewer";
    return next;
  }
  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); setErrors({ ...errors, [event.target.name]: "" }); setMessage(""); }
  async function submit(event) {
    event.preventDefault(); const nextErrors = validate(); setErrors(nextErrors); setMessage("");
    if (Object.keys(nextErrors).length) { setMessage("Please correct the highlighted fields."); return; }
    setBusy(true);
    try {
      const response = await fetch(`${API}/api/medicines`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) { setErrors(data.fields || {}); throw new Error(data.message || "Could not save medicine"); }
      setMessage(data.message); setForm(empty); setErrors({}); await load();
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }
  function field(name, label, type = "text", options = {}) {
    const common = { id: name, name, value: form[name], onChange: change, "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined, ...options };
    return <label htmlFor={name}>{label}{type === "select" ? <select {...common}><option value="">Choose type</option>{["Tablet", "Capsule", "Syrup", "Injection", "Other"].map(x => <option key={x}>{x}</option>)}</select> : <input {...common} type={type} />}{errors[name] && <small id={`${name}-error`}>{errors[name]}</small>}</label>;
  }
  return <main><h1>MediCare</h1><form onSubmit={submit} noValidate><h2>Add medicine</h2>
    {field("name", "Medicine name", "text", { maxLength: 80 })}{field("dosage", "Dosage", "text", { maxLength: 50 })}{field("type", "Medicine type", "select")}
    {field("startDate", "Start date", "date")}{field("endDate", "End date", "date", { min: form.startDate || undefined })}{field("reminderTime", "Reminder time", "time")}
    <label htmlFor="instructions">Instructions<textarea id="instructions" name="instructions" value={form.instructions} onChange={change} maxLength={300} /></label>
    <button disabled={busy}>{busy ? "Saving…" : "Save medicine"}</button>{message && <p role="status">{message}</p>}
  </form><h2>Saved medicines</h2>{items.map(item => <article key={item._id}><b>{item.name}</b> — {item.dosage}, {item.type}<br />{item.startDate?.slice(0, 10)} to {item.endDate?.slice(0, 10)} at {item.reminderTime}</article>)}</main>;
}
createRoot(document.getElementById("root")).render(<App />);
