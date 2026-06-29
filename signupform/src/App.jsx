import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import img2 from  './images/bg-intro-desktop.png'
import img1 from './images/bg-intro-mobile.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
 <div className="min-h-screen w-full flex flex-col md:items-start justify-center lg:justify-start px-4 gap-6">
    <div>
      <img src={img1} alt="Mobile banner" className="block md:hidden w-full" />
      <img src={img2} alt="Desktop banner" className="hidden md:block w-full" />
    </div>
   <div className="absolute top-65 left-1/2 transform -translate-x-1/2 md:left-0 md:translate-x-0 md:ml-40">
  <h1 className="text-white text-3xl font-extrabold  md:text-4xl  [word-spacing:8px] lg:text-4xl">
    Learn to code by 
    <br/>
    watching others
  </h1>
  <br/>
  <p className="text-white text-lg md:text-sm lg:text-sm font-semibold">See how experienced developers solve problems in real-time.
    <br/>
     Watching scripted tutorials is great, but understanding how
     <br/>
      developers think is invaluable.</p>
</div>

<div className="">
  <div className="flex justify-end text-center p-4 md:p-6 lg:p-6 border-2">

  </div>
</div>
</div>  


);

}

export default App
