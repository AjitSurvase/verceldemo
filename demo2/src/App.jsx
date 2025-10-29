import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


  function dothis()
  {
    window.alert("hello");
  }



  return (
    <>
      <h1>Hii there ,I am an Engineer.</h1>
      <button onClick={dothis}>Click me!</button>

      <h2 style={{color:"red"}}>This is the addded code....</h2>
      <h3 style={{color:"yellow"}}>this is the pr demo....</h3>
    </>
  )
}

export default App
