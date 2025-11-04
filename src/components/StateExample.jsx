import React, { useState } from 'react'

/**
 * StateExample - Demonstrates State Management
 * 
 * Interview Points:
 * - State is mutable data that belongs to the component
 * - State changes trigger re-renders
 * - Multiple state variables can be used
 * - State updates are asynchronous
 */

function StateExample() {
  const [name, setName] = useState('')
  const [age, setAge] = useState(18)
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  const addItem = () => {
    if (inputValue.trim()) {
      setItems([...items, { id: Date.now(), text: inputValue }])
      setInputValue('')
    }
  }

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  return (
    <div className="section">
      <h2>3. State Management</h2>
      <div className="example-title">Understanding: State is mutable data that triggers re-renders</div>
      
      <div className="card">
        <h3>Personal Information</h3>
        <input
          className="input"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div style={{ marginTop: '10px' }}>
          <label>Age: </label>
          <input
            type="range"
            min="18"
            max="100"
            value={age}
            onChange={(e) => setAge(parseInt(e.target.value))}
            style={{ width: '200px', marginLeft: '10px' }}
          />
          <span style={{ marginLeft: '10px' }}>{age}</span>
        </div>
        
        {name && (
          <div className="success" style={{ marginTop: '15px' }}>
            Hello, {name}! You are {age} years old.
          </div>
        )}
      </div>

      <div className="card">
        <h3>Dynamic List Management</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <input
            className="input"
            type="text"
            placeholder="Add an item"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addItem()}
            style={{ flex: 1 }}
          />
          <button className="button" onClick={addItem}>
            Add Item
          </button>
        </div>
        
        {items.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>
            No items yet. Add some items!
          </p>
        ) : (
          <div>
            {items.map(item => (
              <div key={item.id} className="list-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{item.text}</span>
                <button 
                  className="button" 
                  onClick={() => removeItem(item.id)}
                  style={{ backgroundColor: '#e74c3c', padding: '5px 15px', fontSize: '12px' }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> State is component-specific. Changes trigger re-renders. 
        Use spread operator for arrays/objects to avoid mutation. Multiple useState hooks can be used.
      </p>
    </div>
  )
}

export default StateExample

