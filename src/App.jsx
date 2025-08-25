import { useState } from 'react'
// import './App.css'
import { TaskForm } from './components/TaskForm'
import { TaskProvider } from './context/TaskContext'

function App() {

  return (
    <TaskProvider>
      <h2>Task Manager</h2>
      <TaskForm />
    </TaskProvider>
  )
}

export default App
