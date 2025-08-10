import React, { useState } from "react"
import TodoForm from "./components/TodoForm"

type Todo = { id: number; text: string }

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])

  const handleAdd = (text: string) => {
    setTodos((prev) => [{ id: Date.now(), text }, ...prev])
  }

  return (
    <div
      style={{
        height: "100vh", // full height
        width: "100vw", // full width
        display: "flex",
        justifyContent: "center", // center horizontally
        alignItems: "center", // center vertically
        background: "#fffae3", // bright pastel yellow
        color: "#222" // dark text
      }}
    >
      <div
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          maxWidth: "400px",
          width: "100%",
          textAlign: "center"
        }}
      >
        <h1 style={{ marginBottom: "1rem" }}>Todo List</h1>
        <TodoForm onAdd={handleAdd} />
        <ul style={{ listStyle: "none", padding: 0, marginTop: "1rem" }}>
          {todos.map((t) => (
            <li
              key={t.id}
              style={{
                background: "#fef3c7",
                padding: "0.6rem 0.8rem",
                marginBottom: "0.5rem",
                borderRadius: "6px"
              }}
            >
              {t.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
