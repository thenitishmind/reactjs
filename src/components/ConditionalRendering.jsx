import React, { useState } from 'react'

/**
 * ConditionalRendering - Demonstrates Conditional Rendering
 * 
 * Interview Points:
 * - if/else statements
 * - Ternary operator (? :)
 * - Logical AND (&&)
 * - Switch statements
 * - Early returns
 */

function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState('guest')
  const [count, setCount] = useState(0)
  const [status, setStatus] = useState('idle')

  // Function to demonstrate early return
  const renderContent = () => {
    if (count < 0) return <div className="error">Count cannot be negative!</div>
    if (count === 0) return <div style={{ color: '#999' }}>Count is zero</div>
    if (count > 10) return <div className="success">Count is greater than 10!</div>
    return <div>Count is between 1 and 10</div>
  }

  return (
    <div className="section">
      <h2>6. Conditional Rendering</h2>
      <div className="example-title">Understanding: Different ways to conditionally render UI</div>
      
      <div className="card">
        <h3>Ternary Operator (? :)</h3>
        <div style={{ marginBottom: '15px' }}>
          <button className="button" onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? 'Logout' : 'Login'}
          </button>
        </div>
        {isLoggedIn ? (
          <div className="success">
            ✅ Welcome! You are logged in.
          </div>
        ) : (
          <div className="error">
            ❌ Please login to continue.
          </div>
        )}
      </div>

      <div className="card">
        <h3>Logical AND (&&)</h3>
        <div style={{ marginBottom: '15px' }}>
          <button className="button" onClick={() => setCount(count + 1)}>
            Increment
          </button>
          <button className="button" onClick={() => setCount(count - 1)}>
            Decrement
          </button>
          <button className="button" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
        <p>Current Count: <strong>{count}</strong></p>
        {count > 5 && (
          <div className="success" style={{ marginTop: '10px' }}>
            Notice: Count is greater than 5!
          </div>
        )}
      </div>

      <div className="card">
        <h3>Switch Statement Pattern</h3>
        <div style={{ marginBottom: '15px' }}>
          <button className="button" onClick={() => setStatus('idle')}>Idle</button>
          <button className="button" onClick={() => setStatus('loading')}>Loading</button>
          <button className="button" onClick={() => setStatus('success')}>Success</button>
          <button className="button" onClick={() => setStatus('error')}>Error</button>
        </div>
        <div>
          {status === 'idle' && (
            <div style={{ padding: '15px', background: '#f0f0f0', borderRadius: '6px' }}>
              ⏸️ Idle state
            </div>
          )}
          {status === 'loading' && (
            <div className="loading">⏳ Loading...</div>
          )}
          {status === 'success' && (
            <div className="success">✅ Success! Operation completed.</div>
          )}
          {status === 'error' && (
            <div className="error">❌ Error occurred! Please try again.</div>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Role-Based Rendering (Multiple Conditions)</h3>
        <div style={{ marginBottom: '15px' }}>
          <button className="button" onClick={() => setUserRole('guest')}>Guest</button>
          <button className="button" onClick={() => setUserRole('user')}>User</button>
          <button className="button" onClick={() => setUserRole('admin')}>Admin</button>
        </div>
        <div>
          {userRole === 'admin' && (
            <div className="success">
              🔐 Admin Dashboard: You have full access
            </div>
          )}
          {userRole === 'user' && (
            <div style={{ padding: '15px', background: '#e3f2fd', borderRadius: '6px' }}>
              👤 User Dashboard: Limited access
            </div>
          )}
          {userRole === 'guest' && (
            <div className="error">
              🚫 Guest: Please register to access content
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Early Return Pattern</h3>
        <p>Count: <strong>{count}</strong></p>
        {renderContent()}
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> Ternary (? :) for if-else. Logical AND (&&) for conditional rendering. 
        Switch pattern for multiple conditions. Early returns in functions for cleaner code. 
        Choose based on readability and use case.
      </p>
    </div>
  )
}

export default ConditionalRendering

