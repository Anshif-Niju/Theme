import { useState } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState("white")

   const toggle=()=>{
    setTheme(theme=="white"?"black":"white")
   }


  return (
    <>

    <div className="main-div" style={{backgroundColor:theme}}>
    <p  style={{color:theme=="white"?"black":"white"}}>This div color changes based on theme</p>

    <button className="toggle-btn" onClick={toggle}>Theme</button>

    </div>


    </>
  )
}

export default App
