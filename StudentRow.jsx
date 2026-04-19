import { useState } from "react";

export default function StudentRow({ index, student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);
  const isPassing = student.score >= 40;

  return (
    <tr>
      <td>{index}</td>
      <td>{student.name}</td>
      <td><strong>{student.score}</strong></td>
      <td>
        <span className={isPassing ? "badge pass" : "badge fail"}>
          {isPassing ? "✅ Pass" : "❌ Fail"}
        </span>
      </td>
      <td>
        <input
          type="number"
          value={inputScore}
          min="0"
          max="100"
          onChange={e => setInputScore(e.target.value)}
        />
        <button
          className="btn-update"
          onClick={() => onUpdateScore(student.id, inputScore)}
        >
          Update
        </button>
      </td>
    </tr>
  );
}