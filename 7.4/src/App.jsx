import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
const CounterControl = ({onAdd, onReset}) => (
  <div className = "flex gap-2">
   <button onClick={onAdd} className = "border p-2">Add</button>
    <button onClick={onReset} className = "border p-2">Reset</button>
  </div>
);
function App() {
  const [stats, setStats] = useState({clicks: 0, lastUpdated: null});
  const updateStats = (newClick) => {
    const newData = {clicks: newClick, lastUpdated: new Date().toLocaleTimeString()};
    setStats(newData);
    localStorage.setItem('stats', JSON.stringify(newData));
  }
  return(
    <div className = "p-10">
      <h3>Clicks: {stats.clicks} | Last: {stats.lastUpdated}</h3>
      <CounterControl
        onAdd={() => updateStats(stats.clicks + 1)}
        onReset={() => updateStats(0)}
      />
    </div>
  )
  
}

export default App
