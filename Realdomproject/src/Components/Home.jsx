import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Home() {
  const negvaite = useNavigate()
  return (
    <div className='h-screen flex flex-col items-center justify-center '>
    <header className=''>
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-center border-4 md:border-6 lg:border-8 border-[#7FFFD4] rounded-xl shadow px-4 py-2">
  TodoApp
</h1>
        

        <button onClick={()=>negvaite('/todo')}
          className='border-4 mt-40  text-xl md:text-2xl  font-bold rounded-sm w-50 md:w-70 shadow-sm  
          border-[#7FFFD4]
          
          '
          >Todolist</button>
    </header>
  

    </div>
  )
}

export default Home