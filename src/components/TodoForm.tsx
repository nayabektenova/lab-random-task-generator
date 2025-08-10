import React, { useEffect, useState } from "react"

type Props = {
  onAdd: (text: string) => void
}

const TodoForm: React.FC<Props> = ({ onAdd }) => {
  const [allTasks, setAllTasks] = useState<string[]>([])
  const [inputValue, setInputValue] = useState("")

  useEffect(() => {
    const url = new URL("../data/tasks.json", import.meta.url)
    fetch(url)
      .then((res) => res.json())
      .then((data) => setAllTasks(data.tasks ?? []))
      .catch((err) => {
        console.error("Failed to load tasks.json", err)
        setAllTasks([])
      })
  }, [])

  const handleGenerateRandomTask = () => {
    if (allTasks.length === 0) return
    const random = allTasks[Math.floor(Math.random() * allTasks.length)]
    setInputValue(random)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = inputValue.trim()
    if (!text) return
    onAdd(text)
    setInputValue("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        alignItems: "center"
      }}
    >
      <button
        type="button"
        onClick={handleGenerateRandomTask}
        style={{
          background: "#f59e0b",
          color: "white",
          padding: "0.5rem 0.8rem",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%",
          fontWeight: "bold"
        }}
      >
        Generate Random Task
      </button>

      <input
        type="text"
        placeholder="Your task will appear here..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{
          padding: "0.5rem",
          borderRadius: "6px",
          border: "1px solid #ccc",
          width: "100%",
          textAlign: "center"
        }}
      />

      <button
        type="submit"
        style={{
          background: "#10b981",
          color: "white",
          padding: "0.5rem 0.8rem",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%",
          fontWeight: "bold"
        }}
      >
        Add to Todo List
      </button>
    </form>
  )
}

export default TodoForm
