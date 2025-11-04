import React, { useState } from 'react'
import './App.css'

const photos = [
  { id: 1, title: 'Sunset Beach', category: 'Nature', emoji: '🌅' },
  { id: 2, title: 'Mountain View', category: 'Nature', emoji: '⛰️' },
  { id: 3, title: 'City Lights', category: 'Urban', emoji: '🌃' },
  { id: 4, title: 'Forest Path', category: 'Nature', emoji: '🌲' },
  { id: 5, title: 'Modern Building', category: 'Urban', emoji: '🏢' },
  { id: 6, title: 'Ocean Wave', category: 'Nature', emoji: '🌊' },
  { id: 7, title: 'Skyline', category: 'Urban', emoji: '🌇' },
  { id: 8, title: 'Flower Field', category: 'Nature', emoji: '🌸' },
  { id: 9, title: 'Bridge', category: 'Urban', emoji: '🌉' },
  { id: 10, title: 'Desert', category: 'Nature', emoji: '🏜️' },
  { id: 11, title: 'Park', category: 'Urban', emoji: '🏞️' },
  { id: 12, title: 'Rainbow', category: 'Nature', emoji: '🌈' }
]

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...new Set(photos.map(photo => photo.category))]

  const filteredPhotos = selectedCategory === 'All'
    ? photos
    : photos.filter(photo => photo.category === selectedCategory)

  return (
    <div className="app">
      <header>
        <h1>📸 Photo Gallery</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="filter-section">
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

      <div className="gallery">
        {filteredPhotos.map(photo => (
          <div
            key={photo.id}
            className="photo-card"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="photo-emoji">{photo.emoji}</div>
            <div className="photo-overlay">
              <h3>{photo.title}</h3>
              <span className="category-tag">{photo.category}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <div className="modal" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedPhoto(null)}>×</button>
            <div className="modal-photo">{selectedPhoto.emoji}</div>
            <h2>{selectedPhoto.title}</h2>
            <p className="modal-category">{selectedPhoto.category}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

