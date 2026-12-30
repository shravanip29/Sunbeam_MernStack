import { useState } from 'react'
// import './App.css'
import Person from './components/Person.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header/>
      <h1>Hello world</h1>
      <p>My first react application</p>
      <Person/>
      <Footer/>
    </div>
  )
}

export default App
