import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  let [counter, setCounter] = useState(0);//sakshisCounter also allowed
  // let counter = 0

  const addValue = () => {// this reduced time compared to js 
    counter = counter + 1;
    setCounter(counter);
    console.log("Clicked...",counter);
  }
  const removeValue = () => {
    counter = counter - 1;
    setCounter(counter);
    console.log("Clicked...",counter);
  }

  return (
    <>
      <h1>Creating a project : Counter</h1>
      <h2>Counter value : {counter}</h2>

      <hr />
      <button onClick={addValue}>Add value ={ counter}</button>
      <br />
      <button onClick={removeValue}>Remove value ={ counter}</button>
      <p>footer</p>
    </>
  )
}

export default App
