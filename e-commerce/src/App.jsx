
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import RegisterPage from './pages/RegisterPage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/reg' element={<RegisterPage />}></Route>
        <Route path='/' element={<Login />}></Route>
        <Route path='/dash' element={<Dashboard/>} ></Route>

      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
