import React, { useState } from 'react'
import './App.css'

const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "Nitish",
    date: "2024-01-15",
    category: "React",
    content: "React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the fundamentals of React including components, props, state, and hooks. Whether you're a beginner or looking to refresh your knowledge, this article covers everything you need to get started with React development.",
    excerpt: "Learn the basics of React and start building amazing user interfaces..."
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    author: "Nitish",
    date: "2024-01-20",
    category: "React",
    content: "React Hooks revolutionized functional component development. useState, useEffect, useContext, and custom hooks allow developers to manage state and side effects in functional components. This article dives deep into each hook with practical examples and best practices.",
    excerpt: "Master React Hooks and take your functional components to the next level..."
  },
  {
    id: 3,
    title: "JavaScript ES6+ Features",
    author: "Nitish",
    date: "2024-02-01",
    category: "JavaScript",
    content: "ES6 introduced many powerful features like arrow functions, destructuring, spread operator, and more. Understanding these features is crucial for modern JavaScript development. This article explains each feature with clear examples.",
    excerpt: "Explore modern JavaScript features that every developer should know..."
  },
  {
    id: 4,
    title: "CSS Grid Layout Guide",
    author: "Nitish",
    date: "2024-02-10",
    category: "CSS",
    content: "CSS Grid is a powerful layout system that allows you to create complex, responsive layouts with ease. Learn how to use grid-template-areas, grid-auto-flow, and other advanced features to build modern web layouts.",
    excerpt: "Master CSS Grid and create beautiful, responsive layouts..."
  },
  {
    id: 5,
    title: "Web Performance Optimization",
    author: "Nitish",
    date: "2024-02-20",
    category: "Performance",
    content: "Performance is crucial for user experience. This guide covers various optimization techniques including code splitting, lazy loading, image optimization, and caching strategies. Learn how to make your web applications faster and more efficient.",
    excerpt: "Optimize your web applications for better performance and user experience..."
  }
]

function App() {
  const [selectedPost, setSelectedPost] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...new Set(blogPosts.map(post => post.category))]

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div className="app">
      <header>
        <h1>📝 Blog Viewer</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="filter-section">
        <label>Filter by Category:</label>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="main-content">
        <div className="posts-list">
          <h2>Blog Posts ({filteredPosts.length})</h2>
          {filteredPosts.map(post => (
            <div
              key={post.id}
              className={`post-card ${selectedPost?.id === post.id ? 'active' : ''}`}
              onClick={() => setSelectedPost(post)}
            >
              <div className="post-header">
                <span className="category-badge">{post.category}</span>
                <span className="date">{post.date}</span>
              </div>
              <h3>{post.title}</h3>
              <p className="author-name">By {post.author}</p>
              <p className="excerpt">{post.excerpt}</p>
            </div>
          ))}
        </div>

        <div className="post-detail">
          {selectedPost ? (
            <>
              <button className="back-btn" onClick={() => setSelectedPost(null)}>← Back</button>
              <article>
                <div className="article-header">
                  <span className="category-badge">{selectedPost.category}</span>
                  <span className="date">{selectedPost.date}</span>
                </div>
                <h2>{selectedPost.title}</h2>
                <p className="author-name">By {selectedPost.author}</p>
                <div className="article-content">
                  {selectedPost.content}
                </div>
              </article>
            </>
          ) : (
            <div className="placeholder">
              <p>Select a blog post to read</p>
              <p className="emoji">📄</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

