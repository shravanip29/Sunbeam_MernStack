import { useState } from 'react'
import Counter from './components/Counter'
import CountryList from './components/CountryList'
import BookCard from './components/BookCard'
import BookList from './components/BookList'
import Login from './components/Login'

function App() {
  return <div className='container'>
    <h1>Hello world</h1>
    <hr/>

    <Counter/>
    <hr/>

    <CountryList/>
    <hr/>

    {/* <BookCard id={1} title="XYZ" author="ABC" category="Fiction" price={100.0}/> */}
    <BookList/>
    <hr/>

    <Login/>
    <hr/>

  </div>
}

export default App
