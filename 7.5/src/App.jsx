import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [formData, setFormData] = useState({username: "", email: ""});
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("session", JSON.stringify(formData));
    alert("DData saved to local storage");
  }
  return (
    <form onSubmit={handleSubmit} className="p-10 flex flex-col gap-4">
      <input
        type="text"
        placeholder="Username"
        value={formData.username}
        onChange={(e) => setFormData({...formData, username: e.target.value})}
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      <button type="submit">Save Data</button>
    </form>
  )
}


export default App
