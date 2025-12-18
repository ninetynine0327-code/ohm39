import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Products from './pages/Products'
import Home from './pages/Home'
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Products' element={<Products/>}/>
      </Routes>
    </Router>
  )
}

export default App