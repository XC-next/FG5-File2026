import React from 'react'
import './Navbar.css'

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="container">
        <h1 className="logo">FG5</h1>
        <nav>
          <a href="/">Home</a>
        </nav>
      </div>
    </header>
  )
}
