import React, { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { ...options, headers: { "Content-Type": "application/json", ...options.headers } });
  if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.message || "Request failed"); }
  return response.status === 204 ? null : response.json();
}
function App() {
  const [items, setItems] = useState([]); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const load = useCallback(async () => { try { setItems(await request("/api/medicines")); setError(""); } catch (e) { setError(e.message); } }, []);
  useEffect(() => { load(); }, [load]);
  async function add(event) {
    event.preventDefault(); setBusy(true); setError("");
    const form = event.currentTarget; const data = new FormData(form);
    try { await request("/api/medicines", { method: "POST", body: JSON.stringify(Object.fromEntries(data)) }); form.reset(); await load(); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function remove(id) { try { await request(`/api/medicines/${id}`, { method: "DELETE" }); await load(); } catch (e) { setError(e.message); } }
  return <main><header><h1>MediCare</h1><p>Medicine schedule</p></header>
    <form onSubmit={add}><h2>Add medicine</h2><label>Name<input name="name" required maxLength="80" /></label><label>Dosage<input name="dosage" required maxLength="50" /></label><label>Frequency<select name="frequency"><option>Once a day</option><option>Twice a day</option><option>Three times a day</option></select></label><button disabled={busy}>{busy ? "Saving…" : "Save medicine"}</button></form>
    {error && <p className="error" role="alert">{error}</p>}<h2>Your medicines</h2>
    {items.length === 0 ? <p>No medicines saved yet.</p> : <ul>{items.map(item => <li key={item._id}><span><b>{item.name}</b><br />{item.dosage} · {item.frequency}</span><button className="delete" onClick={() => remove(item._id)}>Delete</button></li>)}</ul>}
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
