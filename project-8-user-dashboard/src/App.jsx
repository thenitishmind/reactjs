import React, { useState } from 'react'
import './App.css'

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', avatar: '👤' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', avatar: '👩' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'Editor', status: 'Inactive', avatar: '👨' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'Active', avatar: '👱' },
  { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', role: 'User', status: 'Pending', avatar: '🧑' }
]

function App() {
  const [selectedUser, setSelectedUser] = useState(users[0])
  const [searchTerm, setSearchTerm] = useState('')

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'Active').length,
    inactive: users.filter(u => u.status === 'Inactive').length,
    pending: users.filter(u => u.status === 'Pending').length
  }

  return (
    <div className="app">
      <header>
        <h1>👥 User Dashboard</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.active}</h3>
            <p>Active</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏸️</div>
          <div className="stat-info">
            <h3>{stats.inactive}</h3>
            <p>Inactive</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="users-section">
          <div className="section-header">
            <h2>Users</h2>
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="users-list">
            {filteredUsers.map(user => (
              <div
                key={user.id}
                className={`user-card ${selectedUser.id === user.id ? 'active' : ''}`}
                onClick={() => setSelectedUser(user)}
              >
                <div className="avatar">{user.avatar}</div>
                <div className="user-info">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  <span className={`status-badge ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="user-detail">
          <h2>User Details</h2>
          <div className="detail-card">
            <div className="detail-avatar">{selectedUser.avatar}</div>
            <div className="detail-info">
              <h3>{selectedUser.name}</h3>
              <p className="detail-email">{selectedUser.email}</p>
              <div className="detail-meta">
                <div className="meta-item">
                  <span className="label">Role:</span>
                  <span className="value">{selectedUser.role}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Status:</span>
                  <span className={`value status-badge ${selectedUser.status.toLowerCase()}`}>
                    {selectedUser.status}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="label">User ID:</span>
                  <span className="value">#{selectedUser.id}</span>
                </div>
              </div>
              <div className="actions">
                <button className="action-btn primary">Edit User</button>
                <button className="action-btn secondary">View Profile</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

