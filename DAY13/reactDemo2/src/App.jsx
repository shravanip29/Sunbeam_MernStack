import { useState } from 'react'
// import './App.css'
import Product from './components/Product';
import CounterV1 from './components/CounterV1';
// import CounterV1 from './components/CounterV1';

function App() {

  return (
    // React fragment
    <>
      <main className="container">
        <h1 className="text-danger">Hello, React!</h1>
        <p className="text-primary">This is my second react application.</p>
        <hr/>
        <Product id={1} name="iPhone 17" price={120000.0}>
          <div>Best Seller</div>
          <div>Sale</div>
        </Product>
        <br/>
        <Product id={2} name="Mac Book Pro" price={230000.0}>
          <div>~~~~~~~~~~~~~~</div>
        </Product>
        <hr/>
        <CounterV1/>
        <hr/>
      </main>
    </>
  )
}

export default App
