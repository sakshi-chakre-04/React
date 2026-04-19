import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Coffee from "./coffee"

function App() {
  // const [count, setCount] = useState(0)
  const username = "sakshi chakre"

  return (
    <>
      <Coffee/>
      <h1>hello {username}</h1>
      <p>para text</p>
    </>
  )
}

export default App
