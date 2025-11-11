import React, { useState, useEffect } from "react";

const KEY = "todo_simple_v1";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // load once
  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) setTasks(JSON.parse(raw));
  }, []);

  // save when tasks change
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }, [tasks]);

  const add = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTasks([{ id: Date.now(), text: t, done: false }, ...tasks]);
    setText("");
  };

  const toggle = (id) =>
    setTasks(tasks.map(s => s.id === id ? { ...s, done: !s.done } : s));

  const remove = (id) => setTasks(tasks.filter(s => s.id !== id));

  return (
    <div style={{ maxWidth: 480, margin: 24, fontFamily: "sans-serif" }}>
      <h2>Simple To-Do</h2>

      <form onSubmit={add} style={{ display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add task..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Add</button>
      </form>

      <ul style={{ padding: 0, listStyle: "none", marginTop: 12 }}>
        {tasks.map(t => (
          <li key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: 6 }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
            <span style={{ textDecoration: t.done ? "line-through" : "none", flex: 1 }}>{t.text}</span>
            <button onClick={() => remove(t.id)}>Del</button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 12 }}>
        <small>{tasks.length} task{tasks.length !== 1 ? "s" : ""}</small>
      </div>
    </div>
  );
}
