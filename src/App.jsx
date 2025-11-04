import React from 'react'
import Counter from './components/Counter'
import PropsExample from './components/PropsExample'
import StateExample from './components/StateExample'
import HooksExample from './components/HooksExample'
import EventHandling from './components/EventHandling'
import ConditionalRendering from './components/ConditionalRendering'
import ListsAndKeys from './components/ListsAndKeys'
import FormsExample from './components/FormsExample'
import LifecycleExample from './components/LifecycleExample'
import CustomHook from './components/CustomHook'
import './App.css'

function App() {
  return (
    <div className="container">
      <h1>🚀 React.js Interview Practice Project</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Comprehensive examples covering all React concepts for interview preparation
      </p>

      <Counter />
      <PropsExample />
      <StateExample />
      <HooksExample />
      <EventHandling />
      <ConditionalRendering />
      <ListsAndKeys />
      <FormsExample />
      <LifecycleExample />
      <CustomHook />
    </div>
  )
}

export default App

