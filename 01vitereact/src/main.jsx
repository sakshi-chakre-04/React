import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Children } from 'react'

// function MyApp() {

//   return (
//     <div>
//       <h1>Custom App !</h1>
//     </div>
//   )
// }

// const ReactElement={
//   type:'a',
//   props:{
//     href:'https://google.com',
//     target:'_blank'
//   },
//   children:'Click me to visit google'
// }

const anotherElement=(
  <a href="https://google.com" target='_black'>Visit google</a>
)

const reactElement = React.createElement(
  'a',
  {href:'https://google.com', target:'_black'},
  'Click me to visit google'
)

// this is inbuilt render provided by react
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode> 
)
// inside render you can call MyApp also which is a function defined in main.jsx itself instead of App.jsx
// you can also write MyApp() becoz its function as strict jsx then internally convert syntaxes
