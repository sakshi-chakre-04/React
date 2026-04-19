import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username: "sakshi",
    age: 22
  }
  let Arr = [1,2,3];

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl'>Tailwind CSS</h1>
      {/* <Card channel="SakshiTutorials" someObj={myObj} /> */}
      <Card username="SakshiTutorials" btnTxt="click me" />
      <Card />
    </>
  )
}

export default App
