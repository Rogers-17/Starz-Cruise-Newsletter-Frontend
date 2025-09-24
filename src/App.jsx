import React from 'react'
import { Route, Routes, Link} from 'react-router-dom'
import Homepage from './pages/Homepage'
import Thanks from './pages/Thanks'
import Subscribers from './pages/Subscribers'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />}/>
      <Route path="/thanks" element={<Thanks />}/>
      <Route path="/admin/subscribers" element={<Subscribers />}/>
    </Routes>
  )
}

export default App
