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
  const [summary, setSummary] = useState([]);
  const [form, setForm] = useState({ name: "", category: "General", dosage: "", price: "0", stock: "0" });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({ q: "", category: "", minStock: "", sort: "recent", limit: "10" });
  const [message, setMessage] = useState("");
  const load = useCallback(async () => {
    const query = new URLSearchParams({ page, limit: filters.limit, sort: filters.sort });
    if (filters.q.trim()) query.set("q", filters.q.trim());
    if (filters.category.trim()) query.set("category", filters.category.trim());
    if (filters.minStock !== "") query.set("minStock", filters.minStock);
    try {
      const [result, totals] = await Promise.all([request(`/api/medicines?${query}`), request("/api/medicines/summary")]);
      setItems(result.items); setTotal(result.total); setPages(Math.max(1, result.pages)); setSummary(totals); setMessage("");
    } catch (error) { setMessage(error.message); }
  }, [filters, page]);
  useEffect(() => { load(); }, [load]);
  function update(key, value) { setPage(1); setFilters(current => ({ ...current, [key]: value })); }
  async function adjust(item, delta) {
    try { await request(`/api/medicines/${item._id}/stock`, { method: "PATCH", body: JSON.stringify({ delta }) }); await load(); }
    catch (error) { setMessage(error.message); }
  }
  async function add(event) {
    event.preventDefault();
    try {
      await request("/api/medicines", { method: "POST", body: JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock) }) });
      setForm({ name: "", category: "General", dosage: "", price: "0", stock: "0" });
      setPage(1); await load();
    } catch (error) { setMessage(error.message); }
  }
  async function remove(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return;
    try { await request(`/api/medicines/${item._id}`, { method: "DELETE" }); await load(); }
    catch (error) { setMessage(error.message); }
  }
  return <main>
    <header><p>EXPERIMENT 9 · MONGODB OPERATIONS</p><h1>Medicine inventory</h1><p>Search, filter, sort, paginate, update stock, and review aggregation totals.</p></header>
    <section className="summary"><h2>Category summary</h2>{summary.length ? summary.map(row => <article key={row._id}><b>{row._id || "General"}</b><span>{row.products} products · {row.units} units · ₹{Number(row.inventoryValue).toFixed(2)}</span></article>) : <p>No inventory totals yet.</p>}</section>
    <form className="add-form" onSubmit={add}><h2>Add medicine</h2>
      <label>Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}/></label>
      <label>Category<input required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}/></label>
      <label>Dosage<input required value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })}/></label>
      <label>Price<input type="number" min="0" step="0.01" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}/></label>
      <label>Stock<input type="number" min="0" required value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })}/></label>
      <button>Add inventory item</button>
    </form>
    <section className="filters" aria-label="Inventory filters">
      <label>Search<input value={filters.q} onChange={e => update("q", e.target.value)} placeholder="Medicine name"/></label>
      <label>Category<input value={filters.category} onChange={e => update("category", e.target.value)} placeholder="Exact category"/></label>
      <label>Minimum stock<input type="number" min="0" value={filters.minStock} onChange={e => update("minStock", e.target.value)}/></label>
      <label>Sort<select value={filters.sort} onChange={e => update("sort", e.target.value)}><option value="recent">Newest</option><option value="price">Price</option><option value="stock">Stock</option></select></label>
      <label>Page size<select value={filters.limit} onChange={e => update("limit", e.target.value)}><option>5</option><option>10</option><option>20</option><option>50</option></select></label>
    </section>
    {message && <p className="error" role="alert">{message}</p>}
    <section><h2>Records <small>{total} total</small></h2>{items.length ? items.map(item => <article className="medicine" key={item._id}>
      <div><small>{item.category}</small><h3>{item.name}</h3><p>{item.dosage} · ₹{Number(item.price).toFixed(2)}</p></div>
      <div className="stock"><b>{item.stock} in stock</b><div><button onClick={() => adjust(item, -1)} disabled={item.stock <= 0}>− 1</button><button onClick={() => adjust(item, 1)}>+ 1</button><button className="delete" onClick={() => remove(item)}>Delete</button></div></div>
    </article>) : !message && <p>No matching records.</p>}
      <nav><button disabled={page <= 1} onClick={() => setPage(value => value - 1)}>Previous</button><span>Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => setPage(value => value + 1)}>Next</button></nav>
    </section>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
