
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import RegisterPage from './pages/RegisterPage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProDetails from './components/ProDetails'
import { useState } from 'react'
import GameCoinCollector from './components/GameCoinCollector'
import Cart from './pages/cart'

function App() {
  const [loggedUser, setLoggeduser] = useState()
  return (
    <>
   
      <BrowserRouter>
      <Routes>
        <Route path='/reg' element={<RegisterPage />}></Route>
        <Route path='/' element={<Login setLoggeduser={setLoggeduser}/>}></Route>
        <Route path='/dash' element={<Dashboard loggedUser={loggedUser}/>} ></Route>
        <Route path='/dash/ProDetails/:DIG' element={<ProDetails />}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
      </Routes>
      </BrowserRouter>
       <GameCoinCollector />
    </>
  )
}

export default App
