import React, { useState } from 'react'

/**
 * Counter Component - Demonstrates useState Hook
 * 
 * Interview Points:
 * - useState is used to manage component state
 * - State updates trigger re-renders
 * - State is local to the component
 * - Never mutate state directly, always use setter function
 */
function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className="section">
      <h2>1. useState Hook - Counter Example</h2>
      <div className="example-title">Understanding: useState manages component state</div>
      <div className="card">
        <h3 style={{ fontSize: '48px', textAlign: 'center', margin: '20px 0' }}>
          {count}
        </h3>
        <div style={{ textAlign: 'center' }}>
          <button className="button" onClick={increment}>
            Increment (+)
          </button>
          <button className="button" onClick={decrement}>
            Decrement (-)
          </button>
          <button className="button" onClick={reset}>
            Reset
          </button>
        </div>
        <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
          <strong>Key Points:</strong> useState(0) initializes count to 0. 
          setCount updates the state and triggers re-render. 
          Always use setter function, never modify state directly.
        </p>
      </div>
    </div>
  )
}

export default Counter

