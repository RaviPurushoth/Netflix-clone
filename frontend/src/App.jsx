import { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Success from './components/Success'
import Fail from './components/Fail'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {
 

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element = {<Login />}></Route>
        <Route path='/register' element = {<Register />}></Route>
        <Route path='/success' element = {<Success />}></Route>
        <Route path='/fail' element = {<Fail />}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
