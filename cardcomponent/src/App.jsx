import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Image } from 'lucide-react'
import img1 from './images/image-avatar.png';

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex justify-center items-center p-6 mt-5">

  <div className="border-8 border-[#0C192B] h-145 w-80 rounded-2xl">

    <div className="border border-[#14273E] h-full rounded-2xl p-4">
    <img src='https://images.openai.com/static-rsc-4/tVkg4yXpVgc1K0U4Bh-luD2fQrTKSUxoGdZORnJEl-YpRZKh4ysUIl1H_cR7UBMWNcfiqRajmFtP5Ky3e2ZPI0eOLKgnhRvdIC0CflHeqKoC3e7-TWCkbJCwyMoHuEbs8o4Eh0Gd47QBvOoz371D1fsIR_5r3F0eVvqkGrO8b08?purpose=inline'
        className='border-16 border-[#14263D]'
        />
        <div className="bg-[#14273E] p-4">
  <h1 className="text-white font-bold text-xl text-left mb-2">
    Equilibrium #3429
  </h1>

  <p className="text-gray-400 text-left text-sm">
    Our Equilibrium collections promotes <span>balance and calm.</span>
  </p>
</div>
          <div className='flex justify-between items-center  bg-[#14273E]'>
  
  <h1 className='text-[#2DE8ED] flex items-center  p-4'>
    <span className='font-bold'>⟠</span>
    0.041 ETH
  </h1>

  <h1 className='text-gray-400 p-2'>
    🕒3 days left
  </h1>

</div> 
      <div className='bg-[#14273E]'>
         <br/>
         <hr className="w-3/4 mx-auto ml-auto border-gray-400" /> 
         </div>
         <div className='bg-[#14273E]'>
         <br/>
          </div>
       <div className='flex items-center gap-2 text-left bg-[#14273E]'>
        
  <img 
    src={img1} 
    className='w-10 h-10 rounded-full border-2 border-[#202C3C]' 
  />

  <p className='text-[#405570]'>Creation of <span className='text-gray-400'> Jules Wyvern </span></p>

</div>
     
         </div>
        
      </div>
       
           </div>
      
  )
}

export default App
