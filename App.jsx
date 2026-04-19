import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Rahul Sharma", score: 75 },
  { id: 2, name: "Priya Singh", score: 35 },
  { id: 3, name: "Amit Kumar", score: 55 },
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);

  function addStudent(name, score) {
    const newStudent = { id: Date.now(), name, score: Number(score) };
    setStudents([...students, newStudent]);
  }

  function updateScore(id, newScore) {
    setStudents(students.map(s =>
      s.id === id ? { ...s, score: Number(newScore) } : s
    ));
  }

  return (
    <div className="app">
      <Header />
      <div className="main">
        <AddStudentForm onAdd={addStudent} />
        <StudentTable students={students} onUpdateScore={updateScore} />
      </div>
    </div>
  );
}