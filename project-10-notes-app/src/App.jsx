import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })
  const [selectedNote, setSelectedNote] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = () => {
    if (title.trim() || content.trim()) {
      const newNote = {
        id: Date.now(),
        title: title || 'Untitled',
        content,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString()
      }
      setNotes([newNote, ...notes])
      setSelectedNote(newNote)
      setTitle('')
      setContent('')
    }
  }

  const updateNote = () => {
    if (selectedNote) {
      setNotes(notes.map(note =>
        note.id === selectedNote.id
          ? {
              ...note,
              title: title || 'Untitled',
              content,
              updatedAt: new Date().toLocaleString()
            }
          : note
      ))
      setSelectedNote({
        ...selectedNote,
        title: title || 'Untitled',
        content,
        updatedAt: new Date().toLocaleString()
      })
    }
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
    if (selectedNote?.id === id) {
      setSelectedNote(null)
      setTitle('')
      setContent('')
    }
  }

  const selectNote = (note) => {
    setSelectedNote(note)
    setTitle(note.title)
    setContent(note.content)
  }

  const newNote = () => {
    setSelectedNote(null)
    setTitle('')
    setContent('')
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      <header>
        <h1>📝 Notes App</h1>
        <p className="author">By Nitish</p>
      </header>

      <div className="main-content">
        <div className="sidebar">
          <div className="sidebar-header">
            <button className="new-note-btn" onClick={newNote}>
              + New Note
            </button>
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="notes-list">
            {filteredNotes.length === 0 ? (
              <div className="empty-state">
                <p>No notes found</p>
                <p className="emoji">📄</p>
              </div>
            ) : (
              filteredNotes.map(note => (
                <div
                  key={note.id}
                  className={`note-item ${selectedNote?.id === note.id ? 'active' : ''}`}
                  onClick={() => selectNote(note)}
                >
                  <h3>{note.title}</h3>
                  <p className="note-preview">
                    {note.content.substring(0, 50)}...
                  </p>
                  <div className="note-meta">
                    <span>{note.updatedAt}</span>
                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteNote(note.id)
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="editor">
          {selectedNote ? (
            <>
              <div className="editor-header">
                <h2>Edit Note</h2>
                <button className="save-btn" onClick={updateNote}>
                  Save Changes
                </button>
              </div>
              <input
                type="text"
                placeholder="Note title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="title-input"
              />
              <textarea
                placeholder="Start writing..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="content-input"
              />
              <div className="note-info">
                <p>Created: {selectedNote.createdAt}</p>
                <p>Updated: {selectedNote.updatedAt}</p>
              </div>
            </>
          ) : (
            <>
              <div className="editor-header">
                <h2>New Note</h2>
                <button className="save-btn" onClick={addNote}>
                  Save Note
                </button>
              </div>
              <input
                type="text"
                placeholder="Note title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="title-input"
              />
              <textarea
                placeholder="Start writing your note here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="content-input"
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

