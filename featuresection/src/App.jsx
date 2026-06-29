import heroImg from './assets/hero.png'
import img1 from './images/icon-team-builder.svg'
import img2 from './images/icon-supervisor.svg'
import img3 from './images/icon-calculator.svg'
import img4 from './images/icon-karma.svg'
import './App.css'

function App() {
  return (
    <div className='min-h-screen px-4 py-10 md:px-20 bg-[#FAFAFA]'>

      {/* Header */}
      <div className='text-center'>
        <h1 className='text-2xl md:text-4xl text-[#4A4951]'>
          Reliable, efficient delivery
        </h1>

        <h1 className='text-2xl md:text-4xl font-bold text-[#4C4E62] mt-2'>
          Powered by Technology
        </h1>

        <p className='text-sm md:text-base text-[#616066] mt-5 max-w-xl mx-auto'>
          Our Artificial intelligence powered tools use millions of project
          data points to ensure that your project is successful
        </p>
      </div>

      <div className='mt-16 flex flex-col lg:flex-row items-center justify-center gap-8 '>

      
        <div className='flex flex-col border-t-4 border-[#52CECC] bg-white shadow rounded p-6 w-full max-w-xs h-58 lg:mt-10'>
          
          <h1 className='text-xl font-semibold text-[#444347]'>
            Supervisor
          </h1>

          <p className='text-sm text-[#AEAFB1] mt-4'>
            Monitors activity to identify project road blocks
          </p>

          <div className='flex justify-end mt-10'>
            <img src={img2} alt="Supervisor" />
          </div>

        </div>

        
        <div className='w-full max-w-sm    '>

          {/* Team Builder */}
          <div className='flex flex-col border-t-4 border-[#ED5355] bg-white shadow rounded p-6 w-full max-w-xs h-58 lg:mt-10'>
            
            <h1 className='text-xl font-semibold text-[#444347]'>
              Team Builder
            </h1>

            <p className='text-sm text-[#AEAFB1] mt-4'>
              Scans our talent network to create the optimal team for your project
            </p>

            <div className='flex justify-end mt-10'>
              <img src={img1} alt="Team Builder" />
            </div>

          </div>

          {/* Karma */}
          <div className='flex flex-col border-t-4 border-[#FBAC48]  bg-white shadow rounded p-6 w-full max-w-xs h-58 lg:mt-10'>
            
            <h1 className='text-xl font-semibold text-[#444347]'>
              Karma
            </h1>

            <p className='text-sm text-[#AEAFB1] mt-4'>
              Regularly evaluates our talent to ensure quality
            </p>

            <div className='flex justify-end mt-10'>
              <img src={img4} alt="Karma" />
            </div>

          </div>
        </div>

        {/* Right Card */}
        <div className='flex flex-col mt-16 justify-start border-t-4 border-[#599AE3] bg-white shadow rounded mr-18   p-6 w-full max-w-xs h-58 lg:mt-10'>
          
          <h1 className='text-xl font-semibold text-[#444347]'>
            Calculator
          </h1>

          <p className='text-sm text-[#AEAFB1] mt-4'>
            Uses data from past projects to provide better delivery estimates
          </p>

          <div className='flex justify-end mt-10'>
            <img src={img3} alt="Calculator" />
          </div>

        </div>

      </div>
    </div>
  )
}

export default App