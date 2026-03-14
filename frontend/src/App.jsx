import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import {ToastContainer} from "react-toastify"
import PaymentSuccess from './pages/PaymentSuccess'

function App() {
  return (
   <>
    <Routes>
      <Route path={"/"} element={<Home/>}/>
      <Route path={"/payment-success"} element={<PaymentSuccess/>}/>
    </Routes>
    <ToastContainer />
   </>
  )
}

export default App
