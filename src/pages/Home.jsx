import React, { useState } from 'react'
import Header from '../components/Header'
import TodoList from '../components/TodoList'
import '../styles/Home.css'

function Home() {
  
  return (
    <div className='app-container'>
      <Header/>
      
      <TodoList/>
      
    </div>
  )
}

export default Home
