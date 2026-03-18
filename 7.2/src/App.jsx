import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [profile, setProfile] = useState({name: "Ronan", isOnline: false});
  const toggleStatus = () => {
    const updatedProfile = {...profile, isOnline: !profile.isOnline};
    setProfile(updatedProfile);
    localStorage.setItem('profile', JSON.stringify(updatedProfile));
  }
  return(
    <div className = "p-10">
      <h2 className = {profile.isOnline ? "text-green-500" : "text-red-500"}>
        {profile.name} is {profile.isOnline ? "online" : "offline"}
      </h2>
      <button onClick={toggleStatus} className = "border p-2">
        change status
      </button>
    </div>
  )
}

export default App
