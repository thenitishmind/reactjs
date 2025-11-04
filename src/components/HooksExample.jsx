import React, { useState, useEffect, useMemo, useCallback } from 'react'

/**
 * HooksExample - Demonstrates Various React Hooks
 * 
 * Interview Points:
 * - useEffect for side effects
 * - useMemo for expensive calculations
 * - useCallback for memoized functions
 * - Dependency arrays control when hooks run
 */

function HooksExample() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  // useEffect - runs after render
  useEffect(() => {
    console.log('Component rendered or count changed')
    document.title = `Count: ${count}`
    
    // Cleanup function (runs on unmount or before next effect)
    return () => {
      console.log('Cleanup: Resetting title')
      document.title = 'React Interview Practice'
    }
  }, [count]) // Dependency array - only runs when count changes

  // useEffect - runs once on mount (like componentDidMount)
  useEffect(() => {
    console.log('Component mounted')
    // Simulate API call
    setLoading(true)
    setTimeout(() => {
      setUsers([
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' }
      ])
      setLoading(false)
    }, 1000)
  }, []) // Empty array = runs once on mount

  // useMemo - memoize expensive calculation
  const expensiveCalculation = useMemo(() => {
    console.log('Performing expensive calculation...')
    let result = 0
    for (let i = 0; i < count * 1000000; i++) {
      result += i
    }
    return result % 1000 // Simplified for demo
  }, [count])

  // useCallback - memoize function
  const handleUserClick = useCallback((userId) => {
    console.log(`User ${userId} clicked`)
    alert(`You clicked user ${userId}`)
  }, [])

  return (
    <div className="section">
      <h2>4. React Hooks Deep Dive</h2>
      <div className="example-title">Understanding: useEffect, useMemo, useCallback</div>
      
      <div className="card">
        <h3>useEffect Example</h3>
        <p>Count: <strong>{count}</strong></p>
        <p style={{ fontSize: '12px', color: '#666' }}>
          Check the browser tab title - it updates with count!
        </p>
        <button className="button" onClick={() => setCount(count + 1)}>
          Increment (triggers useEffect)
        </button>
      </div>

      <div className="card">
        <h3>useEffect - API Simulation</h3>
        {loading ? (
          <div className="loading">Loading users...</div>
        ) : (
          <div>
            {users.map(user => (
              <div 
                key={user.id} 
                className="list-item"
                onClick={() => handleUserClick(user.id)}
                style={{ cursor: 'pointer' }}
              >
                {user.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3>useMemo Example</h3>
        <input
          className="input"
          type="text"
          placeholder="Enter name (doesn't trigger expensive calc)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p style={{ marginTop: '10px' }}>
          <strong>Expensive Calculation Result:</strong> {expensiveCalculation}
        </p>
        <p style={{ fontSize: '12px', color: '#666' }}>
          This calculation only runs when count changes, not when name changes
        </p>
      </div>

      <div className="card">
        <h3>useCallback Example</h3>
        <p style={{ fontSize: '14px', color: '#666' }}>
          Click on users above - the handleUserClick function is memoized with useCallback.
          Check console to see the function is stable across re-renders.
        </p>
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> useEffect handles side effects. useMemo caches expensive values. 
        useCallback caches functions. Dependency arrays control when hooks execute. 
        Empty array [] = runs once on mount.
      </p>
    </div>
  )
}

export default HooksExample

