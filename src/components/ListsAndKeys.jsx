import React, { useState } from 'react'

/**
 * ListsAndKeys - Demonstrates Rendering Lists and Keys
 * 
 * Interview Points:
 * - map() function to render lists
 * - Keys help React identify changed items
 * - Keys should be unique and stable
 * - Prefer IDs over indices as keys
 * - Keys are not accessible in components
 */

function ListsAndKeys() {
  const [todos, setTodos] = useState([
    { id: 1, task: 'Learn React', completed: false },
    { id: 2, task: 'Build a project', completed: false },
    { id: 3, task: 'Prepare for interview', completed: false }
  ])
  const [newTask, setNewTask] = useState('')

  const addTodo = () => {
    if (newTask.trim()) {
      setTodos([...todos, {
        id: Date.now(), // Using timestamp as unique ID
        task: newTask,
        completed: false
      }])
      setNewTask('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Bad example - using index as key (only for demonstration)
  const BadExample = ({ items }) => (
    <div style={{ marginTop: '15px', padding: '15px', background: '#fff3cd', borderRadius: '6px' }}>
      <h4 style={{ color: '#856404' }}>⚠️ Bad Example (Using Index as Key)</h4>
      {items.map((item, index) => (
        <div key={index} className="list-item">
          {index + 1}. {item.task}
        </div>
      ))}
      <p style={{ fontSize: '12px', color: '#856404', marginTop: '10px' }}>
        Using index as key can cause issues when list order changes
      </p>
    </div>
  )

  return (
    <div className="section">
      <h2>7. Lists and Keys</h2>
      <div className="example-title">Understanding: Rendering dynamic lists with proper keys</div>
      
      <div className="card">
        <h3>Todo List with Proper Keys</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <input
            className="input"
            type="text"
            placeholder="Add a new task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            style={{ flex: 1 }}
          />
          <button className="button" onClick={addTodo}>
            Add Task
          </button>
        </div>

        <div>
          {todos.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
              No tasks yet. Add some tasks!
            </p>
          ) : (
            todos.map(todo => (
              <div
                key={todo.id} // ✅ Using unique ID as key
                className="list-item"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  opacity: todo.completed ? 0.6 : 1
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span>{todo.task}</span>
                </div>
                <button
                  className="button"
                  onClick={() => deleteTodo(todo.id)}
                  style={{ backgroundColor: '#e74c3c', padding: '5px 15px', fontSize: '12px' }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="card">
        <h3>Rendering Array of Objects</h3>
        <div className="grid">
          {[
            { id: 1, name: 'React', category: 'Library' },
            { id: 2, name: 'Vue', category: 'Framework' },
            { id: 3, name: 'Angular', category: 'Framework' }
          ].map(item => (
            <div key={item.id} className="card" style={{ margin: 0 }}>
              <h4>{item.name}</h4>
              <p style={{ fontSize: '12px', color: '#666' }}>{item.category}</p>
            </div>
          ))}
        </div>
      </div>

      <BadExample items={todos} />

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> Always use map() for lists. Keys must be unique among siblings. 
        Prefer stable IDs over indices. Keys help React efficiently update the DOM. 
        Keys are not accessible as props in components.
      </p>
    </div>
  )
}

export default ListsAndKeys

