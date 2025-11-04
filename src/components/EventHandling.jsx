import React, { useState } from 'react'

/**
 * EventHandling - Demonstrates Event Handling in React
 * 
 * Interview Points:
 * - React uses SyntheticEvents
 * - Event handlers are camelCase
 * - Prevent default behavior with preventDefault()
 * - Access event object properties
 * - Different ways to bind handlers
 */

function EventHandling() {
  const [message, setMessage] = useState('')
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 })
  const [keyPressed, setKeyPressed] = useState('')

  // Inline arrow function
  const handleClick = () => {
    setMessage('Button clicked!')
  }

  // Function with event parameter
  const handleInputChange = (e) => {
    setMessage(e.target.value)
  }

  // Prevent default behavior
  const handleFormSubmit = (e) => {
    e.preventDefault()
    alert(`Form submitted with: ${message}`)
    setMessage('')
  }

  // Mouse event
  const handleMouseMove = (e) => {
    setCoordinates({ x: e.clientX, y: e.clientY })
  }

  // Keyboard event
  const handleKeyPress = (e) => {
    setKeyPressed(`Key pressed: ${e.key} (Code: ${e.code})`)
  }

  // Multiple events
  const handleDoubleClick = () => {
    setMessage('Double clicked!')
  }

  return (
    <div className="section">
      <h2>5. Event Handling</h2>
      <div className="example-title">Understanding: React SyntheticEvents and event handlers</div>
      
      <div className="card">
        <h3>Click Events</h3>
        <button className="button" onClick={handleClick}>
          Click Me
        </button>
        <button className="button" onDoubleClick={handleDoubleClick}>
          Double Click Me
        </button>
        <button className="button" onClick={() => setMessage('Inline handler')}>
          Inline Handler
        </button>
        {message && <p style={{ marginTop: '10px', color: '#667eea' }}>{message}</p>}
      </div>

      <div className="card">
        <h3>Form Events</h3>
        <form onSubmit={handleFormSubmit}>
          <input
            className="input"
            type="text"
            placeholder="Type and press Enter or click Submit"
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
          />
          <button className="button" type="submit" style={{ marginTop: '10px' }}>
            Submit Form
          </button>
          {keyPressed && <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>{keyPressed}</p>}
        </form>
      </div>

      <div 
        className="card"
        onMouseMove={handleMouseMove}
        style={{ cursor: 'crosshair', minHeight: '150px' }}
      >
        <h3>Mouse Events</h3>
        <p>Move your mouse here to see coordinates</p>
        <p style={{ marginTop: '10px', color: '#667eea', fontSize: '18px' }}>
          X: {coordinates.x}, Y: {coordinates.y}
        </p>
      </div>

      <div className="card">
        <h3>Event Object Access</h3>
        <button 
          className="button"
          onClick={(e) => {
            console.log('Event type:', e.type)
            console.log('Target:', e.target)
            console.log('Current target:', e.currentTarget)
            alert('Check console for event details!')
          }}
        >
          Click to See Event Details (Check Console)
        </button>
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> React events are SyntheticEvents (wrappers around native events). 
        Use camelCase (onClick, not onclick). Access event object as first parameter. 
        Use preventDefault() to stop default behavior. Multiple ways to bind handlers.
      </p>
    </div>
  )
}

export default EventHandling

