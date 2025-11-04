import React, { useState, useEffect } from 'react'

/**
 * CustomHook - Demonstrates Custom Hooks
 * 
 * Interview Points:
 * - Custom hooks start with "use"
 * - Reusable logic between components
 * - Can use other hooks inside
 * - Share stateful logic
 */

// Custom Hook 1: useLocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      setStoredValue(value)
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(error)
    }
  }

  return [storedValue, setValue]
}

// Custom Hook 2: useCounter
function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue)

  const increment = () => setCount(prev => prev + step)
  const decrement = () => setCount(prev => prev - step)
  const reset = () => setCount(initialValue)

  return { count, increment, decrement, reset }
}

// Custom Hook 3: useWindowSize
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowSize
}

// Custom Hook 4: useFetch (simplified)
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    
    fetch(url)
      .then(response => response.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [url])

  return { data, loading, error }
}

/**
 * Component using Custom Hooks
 */
function CustomHook() {
  // Using useLocalStorage hook
  const [name, setName] = useLocalStorage('userName', '')
  
  // Using useCounter hook
  const counter1 = useCounter(0, 1)
  const counter2 = useCounter(10, 5)
  
  // Using useWindowSize hook
  const { width, height } = useWindowSize()
  
  // Using useFetch hook (commented out - requires real API)
  // const { data, loading, error } = useFetch('https://api.example.com/data')

  return (
    <div className="section">
      <h2>10. Custom Hooks</h2>
      <div className="example-title">Understanding: Creating reusable custom hooks</div>
      
      <div className="card">
        <h3>useLocalStorage Hook</h3>
        <input
          className="input"
          type="text"
          placeholder="Enter name (saved to localStorage)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          Your name is saved: <strong>{name || 'Not set'}</strong>
        </p>
        <p style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
          Refresh the page - your name persists!
        </p>
      </div>

      <div className="card">
        <h3>useCounter Hook (Used Twice)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <h4>Counter 1 (step: 1)</h4>
            <p style={{ fontSize: '24px', margin: '10px 0' }}>{counter1.count}</p>
            <button className="button" onClick={counter1.increment}>+</button>
            <button className="button" onClick={counter1.decrement}>-</button>
            <button className="button" onClick={counter1.reset}>Reset</button>
          </div>
          <div>
            <h4>Counter 2 (step: 5)</h4>
            <p style={{ fontSize: '24px', margin: '10px 0' }}>{counter2.count}</p>
            <button className="button" onClick={counter2.increment}>+</button>
            <button className="button" onClick={counter2.decrement}>-</button>
            <button className="button" onClick={counter2.reset}>Reset</button>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>useWindowSize Hook</h3>
        <p>Window Dimensions:</p>
        <div style={{ fontSize: '18px', color: '#667eea', marginTop: '10px' }}>
          Width: <strong>{width}px</strong> × Height: <strong>{height}px</strong>
        </div>
        <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          Resize your browser window to see it update!
        </p>
      </div>

      <div className="card">
        <h3>Custom Hook Benefits</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>✅ Reusable logic across components</li>
          <li>✅ Cleaner component code</li>
          <li>✅ Easy to test independently</li>
          <li>✅ Follow React hooks rules</li>
          <li>✅ Can compose multiple hooks</li>
        </ul>
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> Custom hooks must start with "use". 
        They can use other hooks inside. Share stateful logic between components. 
        Extract logic to make components cleaner. Follow same rules as regular hooks.
      </p>
    </div>
  )
}

export default CustomHook

