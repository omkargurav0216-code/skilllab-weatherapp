import React from 'react'
import Weather from './Weather'
import Navbar from './Navbar'
import './App.css'

function App() {
  return (
    <>
    <Navbar/>
    <div className="app">
    <Weather/>

    </div>
    </>
  )
}

export default App