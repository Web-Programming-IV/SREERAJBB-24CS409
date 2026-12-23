import React from "react";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import "./style.css";

function App() {
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("http://localhost:5000/api/medicines")
      .then(response => { if (!response.ok) throw new Error("Could not load medicines"); return response.json(); })
      .then(setMedicines).catch(err => setError(err.message));
  }, []);
  return <main><h1>MediCare</h1><p>MERN stack medicine list</p>
    {error && <p role="alert">{error}. Add a record in MongoDB to see it here.</p>}
    {medicines.length === 0 && !error ? <p>No medicines found.</p> : null}
    <ul>{medicines.map(item => <li key={item._id}><b>{item.name}</b> — {item.dosage} ({item.frequency})</li>)}</ul>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
