import Profile from './Component/Profile'
import Home from './Component/Home'

import './App.css'

import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <Routes>

      <Route
        path='/'
        element={<Profile />}
      />

      <Route
        path='/home'
        element={<Home />}
      />
      
      
    </Routes>
  )
}

export default App