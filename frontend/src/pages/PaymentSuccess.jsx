import React from 'react'
import { useNavigate } from 'react-router-dom'


const PaymentSuccess = () => {
    const navigate = useNavigate();
  return (
    <div className='h-[100vh] w-[100vw] flex flex-col items-center justify-center'>
        <h1 className='text-5xl font-bold'>Payment Successfull ✅ </h1>
        <button onClick={()=>navigate("/")} className='p-2 bg-green-300 rounded-md m-6'>Go To Home</button>
    </div>
  )
}

export default PaymentSuccess
