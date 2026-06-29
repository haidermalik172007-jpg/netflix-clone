import { useState } from 'react'
import img1 from './images/bg-top.svg'
import img2 from './images/bg-bottom.svg'
import './App.css'

function App() {
  const [isYearly, setIsYearly] = useState(false);

  const handleToggle = () => {
    setIsYearly(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-[#F7F7FF]">

      <div className='flex justify-center mt-40'>
        <h1 className='font-semibold text-3xl text-center text-[#858699]'>
          Our Pricing
        </h1>
      </div>

      <div className='flex justify-center mt-10'>
        <div className='flex items-center gap-4'>

          <span className={`text-sm ${isYearly ? "text-white font-medium" : "text-[#CDCDD7]"}`}>
            Annually
          </span>

          <div
            onClick={handleToggle}
            className={`w-10 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors duration-300
              ${isYearly ? "bg-[#8C91E5]" : "bg-[#CDCDD7]"}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform duration-300
              ${isYearly ? "translate-x-4" : "translate-x-0"}`}
            />
          </div>

          <span className={`text-sm ${!isYearly ? "text-white font-medium" : "text-[#CDCDD7]"}`}>
            Monthly
          </span>
        </div> 
        </div>  

     <div className='flex border-2 justify-start absolute p-12 mt-40 rounded border-[#FFFFFF] w-72 h-100 ml-30 shadow'>
  <div className='text-center w-full -mt-12 p-2'>
    
    <h1 className='text-xl text-gray-600 font-semibold'>Basic</h1>
    
    <h1 className='font-extrabold text-4xl mt-4 text-[#4C4F62]'>
      <span className='text-3xl text-[#494D62]'>$</span>19.99
    </h1>

    <hr className="w-full mt-14 text-gray-300" />

    <p className='text-center mt-4 text-[#87878E]'>
      500 GB Storage
    </p>

    <hr className='font-extrabold text-4xl mt-4 text-[#4C4F61]' />

     <p className='text-center mt-4 text-[#87878E]'>
      2 Users Allowed
    </p>

     <hr className='font-extrabold text-4xl mt-4 text-[#4C4F61]' />
     
     <p className='text-center mt-4 text-[#87878E]'>
      Send up to 3 GB
    </p>

     <hr className='font-extrabold text-4xl mt-4  text-[#4C4F61]' />

     <div className='flex justify-center mt-4 '>
  <button className='px-10 py-2 border-2 border-[#7B80E3] rounded bg-[#7B80E3] text-white text-sm'>
    LEARN MORE
  </button>
</div>
  </div>
  <div className='flex border-4 justify-between -mt-16 p-12 rounded border-[#FFFFFF] max-w-120 w-full h-120 ml-30 shadow'>
  
  <div className='text-center p-2'>
    <h1>Professional</h1>
  </div>

</div>
</div> 
 
 

<div className="relative mt-180">

  <img
    src={img2}
    alt=""
    className="absolute bottom-0 left-0 w-50 opacity-60"
  />

</div>
<div className='flex justify-end'>
  <img src={img1} alt="" />
</div>
</div>  
  );
}

export default App