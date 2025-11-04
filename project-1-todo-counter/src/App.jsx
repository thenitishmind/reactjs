import React, { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [totalCount, setTotalCount] = useState(0)
  const [completedCount, setCompletedCount] = useState(0)

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
      }
      setTodos([...todos, newTodo])
      setTotalCount(totalCount + 1)
      setInputValue('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        const newCompleted = !todo.completed
        setCompletedCount(completedCount + (newCompleted ? 1 : -1))
        return { ...todo, completed: newCompleted }
      }
      return todo
    }))
  }

  const deleteTodo = (id) => {
    const todo = todos.find(t => t.id === id)
    if (todo?.completed) {
      setCompletedCount(completedCount - 1)
    }
    setTodos(todos.filter(todo => todo.id !== id))
    setTotalCount(totalCount - 1)
  }

  const pendingCount = totalCount - completedCount

  return (
    <div className="app">
      <header>
        <h1>📊 Todo Counter App</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="counter-section">
        <div className="counter-card total">
          <h3>Total Tasks</h3>
          <div className="counter-number">{totalCount}</div>
        </div>
        <div className="counter-card completed">
          <h3>Completed</h3>
          <div className="counter-number">{completedCount}</div>
        </div>
        <div className="counter-card pending">
          <h3>Pending</h3>
          <div className="counter-number">{pendingCount}</div>
        </div>
      </div>

      <div className="todo-section">
        <div className="input-group">
          <input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo}>Add</button>
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-state">No tasks yet. Add some tasks!</p>
          ) : (
            todos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App

