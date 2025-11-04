import React from 'react'

/**
 * PropsExample - Demonstrates Props (Properties)
 * 
 * Interview Points:
 * - Props are read-only data passed from parent to child
 * - Props are immutable
 * - Can destructure props for cleaner code
 * - Default props can be set
 */

// Child Component receiving props
function UserCard({ name, age, email, isActive }) {
  return (
    <div className="card" style={{ backgroundColor: isActive ? '#e8f5e9' : '#fff3e0' }}>
      <h3>{name}</h3>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Status:</strong> {isActive ? '✅ Active' : '⏸️ Inactive'}</p>
    </div>
  )
}

// Component with default props
function Greeting({ name = 'Guest', greeting = 'Hello' }) {
  return (
    <div className="card">
      <h3>{greeting}, {name}!</h3>
    </div>
  )
}

/**
 * Main Props Example Component
 */
function PropsExample() {
  const user1 = { name: 'John Doe', age: 28, email: 'john@example.com', isActive: true }
  const user2 = { name: 'Jane Smith', age: 32, email: 'jane@example.com', isActive: false }

  return (
    <div className="section">
      <h2>2. Props (Properties)</h2>
      <div className="example-title">Understanding: Props pass data from parent to child</div>
      
      <div className="grid">
        <UserCard 
          name={user1.name}
          age={user1.age}
          email={user1.email}
          isActive={user1.isActive}
        />
        <UserCard 
          name={user2.name}
          age={user2.age}
          email={user2.email}
          isActive={user2.isActive}
        />
      </div>

      <div style={{ marginTop: '20px' }}>
        <Greeting name="React Developer" greeting="Welcome" />
        <Greeting name="Student" />
        <Greeting />
      </div>

      <p style={{ marginTop: '15px', color: '#666', fontSize: '14px' }}>
        <strong>Key Points:</strong> Props are immutable, read-only data passed from parent to child. 
        Use destructuring for cleaner code. Props cannot be modified by the child component.
      </p>
    </div>
  )
}

export default PropsExample

