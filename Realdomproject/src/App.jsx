import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Todolist from './Components/Todolist'
import Home from './Components/Home'
import EditTodo from './Components/EditTodo'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/todo" element={<Todolist />} />

        <Route path="/edit" element={<EditTodo />} />

      </Routes>

    </BrowserRouter>

  )
}

export default App