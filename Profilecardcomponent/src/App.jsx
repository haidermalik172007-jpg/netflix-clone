import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import img1 from './images/bg-pattern-top.svg'
import img2 from './images/bg-pattern-bottom.svg'
import img3 from './images/bg-pattern-card.svg'
import img4 from './images/image-victor.jpg'
import { Images } from 'lucide-react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-[#19A1AD] overflow-hidden relative flex justify-center items-center px-4">

      {/* Top Background */}
      <img 
        src={img1} 
        alt="img1"
        className='absolute -top-40 -left-40 w-72 md:w-120'
      />

      {/* Bottom Background */}
      <img
        src={img2}
        alt="img2"
        className='absolute -bottom-40 -right-40 w-72 md:w-120'
      />

      {/* Card */}
      <div className='relative bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden'>

        {/* Card Top Image */}
        <img
          src={img3}
          alt=""
          className="w-full"
        />

        {/* Content */}
        <div className='relative flex flex-col items-center pt-16 pb-6'>

          {/* Profile Image */}
          <img
            src={img4}
            alt=""
            className='w-24 rounded-full border-4 border-white absolute -top-12'
          />

          {/* Name */}
          <h1 className="font-semibold text-xl">
            Victor Crest <span className="text-[#CFCFCF]">26</span>
          </h1>

          {/* City */}
          <p className="text-sm text-[#CFCFCF]">
            London
          </p>

          {/* Line */}
          <hr className='border-gray-200 w-full mt-6' />

          {/* Stats */}
          <div className="flex justify-between w-full px-6 mt-6 text-center">

            <div>
              <h1 className="font-semibold text-xl">80K</h1>
              <p className="text-sm text-[#CFCFCF]">Followers</p>
            </div>

            <div>
              <h1 className="font-semibold text-xl">803K</h1>
              <p className="text-sm text-[#CFCFCF]">Likes</p>
            </div>

            <div>
              <h1 className="font-semibold text-xl">1.4K</h1>
              <p className="text-sm text-[#CFCFCF]">Photos</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default App