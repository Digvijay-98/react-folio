import {BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import ProjectList from './components/ProjectList'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<ProjectList />}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
