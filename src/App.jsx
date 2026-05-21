import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

const student = {
  name: 'Thieu Quang Tung',
  id: 'HE204582',
  class: 'SE2004',
  major: 'Software Engineering',
  avatar: heroImg,
  hobbies: ['Reading', 'Gaming', 'Coding'],
}

function App() {
  const [isOnline, setIsOnline]       = useState(true)
  const [darkMode, setDarkMode]       = useState(false)
  const [activeHobby, setActiveHobby] = useState(null)

  return (
    <div id="page" className={darkMode ? 'dark' : ''}>

      <button id="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️' : '🌙'}
      </button>

      <div id="card">

        <img src={student.avatar} alt={student.name} id="avatar" />

        <h1 id="student-name">{student.name}</h1>

        <button
          className={`pill ${isOnline ? 'pill-green' : 'pill-grey'}`}
          onClick={() => setIsOnline(!isOnline)}
        >
          {isOnline ? '🟢 Online' : '⚫ Offline'}
        </button>

        <ul id="meta-list">
          <li>
            <span className="meta-key">Student ID</span>
            <span className="meta-val">{student.id}</span>
          </li>
          <li>
            <span className="meta-key">Class</span>
            <span className="meta-val">{student.class}</span>
          </li>
          <li>
            <span className="meta-key">Major</span>
            <span className="meta-val">{student.major}</span>
          </li>
        </ul>

        <span id="hobbies-label">Hobbies</span>

        <ul id="hobby-list">
          {student.hobbies.map((hobby, i) => (
            <li
              key={hobby}
              className={`hobby-tag ${activeHobby === i ? 'active' : ''}`}
              onClick={() => setActiveHobby(activeHobby === i ? null : i)}
            >
              {hobby}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App