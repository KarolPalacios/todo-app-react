import React from 'react'
import logo from '../assets/list-icon.png'
import '../styles/Header.css'

function Header() {
  return (
    <header className='header'>
      <div className='header-content'>
        <img src={logo} alt="Logo" className='header-logo' />
        <h1 className='header-title'>Mis tareas</h1>
      </div>
    </header>
  )
}

export default Header
