import { useState } from "react";

export default function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || score === "") return alert("Fill all fields");
    onAdd(name.trim(), score);
    setName("");
    setScore("");
  }

  return (
    <div className="form-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Score (0-100)"
          value={score}
          min="0"
          max="100"
          onChange={e => setScore(e.target.value)}
        />
        <button type="submit" className="btn-add">➕ Add Student</button>
      </form>
    </div>
  );
}