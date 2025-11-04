import React, { useState, useEffect } from 'react'

/**
 * LifecycleExample - Demonstrates Component Lifecycle
 * 
 * Interview Points:
 * - componentDidMount equivalent (useEffect with empty deps)
 * - componentDidUpdate equivalent (useEffect with deps)
 * - componentWillUnmount equivalent (cleanup in useEffect)
 * - Multiple useEffect hooks
 */

function LifecycleExample() {
  const [count, setCount] = useState(0)
  const [mounted, setMounted] = useState(true)

  // componentDidMount - runs once after first render
  useEffect(() => {
    console.log('✅ Component mounted (componentDidMount equivalent)')
    
    // componentWillUnmount - cleanup function
    return () => {
      console.log('❌ Component will unmount (componentWillUnmount equivalent)')
    }
  }, []) // Empty dependency array = runs once

  // componentDidUpdate - runs after every render when count changes
  useEffect(() => {
    if (count > 0) {
      console.log(`🔄 Count updated to: ${count} (componentDidUpdate equivalent)`)
    }
  }, [count]) // Dependency array with count = runs when count changes

  // Runs on every render (both mount and update)
  useEffect(() => {
    console.log('📊 Component rendered (mount or update)')
  }) // No dependency array = runs on every render

  // Example: Setting up and cleaning up subscriptions
  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log('⏰ Timer tick (interval running)')
    }, 1000)

    // Cleanup: clear interval on unmount
    return () => {
      clearInterval(intervalId)
      console.log('🧹 Interval cleared (cleanup)')
    }
  }, [])

  return (
    <div className="section">
      <h2>9. Component Lifecycle</h2>
      <div className="example-title">Understanding: Mounting, Updating, and Unmounting phases</div>
      
      <div className="card">
        <h3>Lifecycle Phases</h3>
        <div style={{ marginBottom: '20px' }}>
          <p><strong>Count:</strong> {count}</p>
          <button className="button" onClick={() => setCount(count + 1)}>
            Increment (triggers update)
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <button 
            className="button"
            onClick={() => setMounted(!mounted)}
            style={{ backgroundColor: mounted ? '#e74c3c' : '#27ae60' }}
          >
            {mounted ? 'Unmount Component' : 'Mount Component'}
          </button>
        </div>

        {mounted && (
          <div style={{ padding: '15px', background: '#e8f5e9', borderRadius: '6px' }}>
            <h4>Lifecycle Phases:</h4>
            <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
              <li><strong>Mounting:</strong> Component is created and inserted into DOM</li>
              <li><strong>Updating:</strong> Component re-renders due to state/props changes</li>
              <li><strong>Unmounting:</strong> Component is removed from DOM</li>
            </ul>
            <p style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
              Check the browser console to see lifecycle logs!
            </p>
          </div>
        )}

        {!mounted && (
          <div style={{ padding: '15px', background: '#ffebee', borderRadius: '6px', textAlign: 'center' }}>
            <p>Component is unmounted. Click "Mount Component" to see it again.</p>
          </div>
        )}
      </div>

      <div className="card">
        <h3>useEffect Dependency Array Rules</h3>
        <div style={{ fontSize: '14px' }}>
          <div style={{ marginBottom: '10px', padding: '10px', background: '#e3f2fd', borderRadius: '6px' }}>
            <strong>Empty []:</strong> Runs once after mount, cleanup on unmount
          </div>
          <div style={{ marginBottom: '10px', padding: '10px', background: '#fff3e0', borderRadius: '6px' }}>
            <strong>With dependencies [count]:</strong> Runs when dependencies change
          </div>
          <div style={{ padding: '10px', background: '#f3e5f5', borderRadius: '6px' }}>
            <strong>No array:</strong> Runs on every render (use carefully!)
          </div>
        </div>
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> useEffect with [] = componentDidMount. 
        useEffect with dependencies = componentDidUpdate. 
        Return function = componentWillUnmount. 
        Multiple useEffect hooks can be used. Check console for lifecycle logs.
      </p>
    </div>
  )
}

export default LifecycleExample

