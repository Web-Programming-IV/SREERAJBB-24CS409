import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
const API = "http://localhost:5000";
function App() {
  const [mode, setMode] = useState("login"); const [message, setMessage] = useState(""); const [profile, setProfile] = useState(null);
  async function submit(event) {
    event.preventDefault(); setMessage(""); const form = event.currentTarget; const body = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch(`${API}/api/auth/${mode === "login" ? "login" : "register"}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await response.json(); if (!response.ok) throw new Error(data.message || "Request failed");
      if (mode === "login") { sessionStorage.setItem("token", data.token); setProfile(data.user); } else { setMessage("Registration successful. You can now sign in."); setMode("login"); }
      form.reset();
    } catch (e) { setMessage(e.message); }
  }
  async function loadProfile() {
    try { const r = await fetch(`${API}/api/auth/me`, { headers: { Authorization: `Bearer ${sessionStorage.getItem("token") || ""}` } }); const data = await r.json(); if (!r.ok) throw new Error(data.message); setProfile(data); setMessage(""); }
    catch (e) { setMessage(e.message); }
  }
  function logout() { sessionStorage.removeItem("token"); setProfile(null); setMessage("Signed out."); }
  return <main><h1>MediCare account</h1>{profile ? <section><p>Signed in as <b>{profile.name}</b> ({profile.email})</p><button onClick={loadProfile}>Load protected profile</button> <button onClick={logout}>Sign out</button></section> : <form onSubmit={submit}><h2>{mode === "login" ? "Sign in" : "Create account"}</h2>{mode === "register" && <label>Name<input name="name" required /></label>}<label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" minLength="8" required /></label><button>{mode === "login" ? "Sign in" : "Register"}</button><p><button type="button" className="link" onClick={() => { setMode(mode === "login" ? "register" : "login"); setMessage(""); }}>{mode === "login" ? "Create an account" : "Already registered? Sign in"}</button></p></form>}{message && <p role="status">{message}</p>}</main>;
}
createRoot(document.getElementById("root")).render(<App />);
