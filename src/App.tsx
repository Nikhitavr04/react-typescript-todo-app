import { useState } from 'react'
import './App.css'

interface Todo {
  id: number
  title: string
  completed: boolean
}

function App() {

  const [task, setTask] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState("All")

  const addTask = () => {
    if (task.trim() === "") return

    if (editingId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editingId
            ? { ...todo, title: task }
            : todo
        )
      )

      setEditingId(null)
    } else {
      const newTodo: Todo = {
        id: Date.now(),
        title: task,
        completed: false
      }

      setTodos([...todos, newTodo])
    }

    setTask("")
  }

  const deleteTask = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleTask = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const editTask = (todo: Todo) => {
    setTask(todo.title)
    setEditingId(todo.id)
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") {
      return !todo.completed
    }

    if (filter === "Completed") {
      return todo.completed
    }

    return true
  })

  return (
    <div className="app">
      <h1>My To-Do List</h1>
      <p>Manage your daily tasks</p>

      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />

        <button onClick={addTask}>
          {editingId !== null ? "Update Task" : "Add Task"}
        </button>
      </div>
      
      <div className="filters">
        <button
          className={filter === "All" ? "selected" : ""}
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={filter === "Active" ? "selected" : ""}
          onClick={() => setFilter("Active")}
        >
          Active
        </button>

        <button
          className={filter === "Completed" ? "selected" : ""}
          onClick={() => setFilter("Completed")}
        >
          Completed
        </button>
      </div>

      <div className="todo-list">
        <h2 className="task-heading">Your Tasks</h2>
        <p>Total Tasks: {todos.length}</p>
        {filteredTodos.map((todo) => (
          <div key={todo.id} className="todo-item">

            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTask(todo.id)}
            />

            <span className={todo.completed ? "completed" : ""}>
              {todo.title}
            </span>

            <button onClick={() => editTask(todo)}>
              Edit
            </button>

            <button onClick={() => deleteTask(todo.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App