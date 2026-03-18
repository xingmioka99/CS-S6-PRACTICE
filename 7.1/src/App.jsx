import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const defaultUser = {name: "Xing", visit: 0};
  const [user, setUser] = useState(() => {
    const save = localStorage.getItem("user_data");
    return save ? JSON.parse(save) : defaultUser;
  });
  return (
    <div className = "p-10">
      <h1>Welcome {user.name}</h1>
      <p>You have visited {user.visit} times.</p>
    </div>
  );
}

export default App
