import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex items-center justify-center  p-6 max-w-4xl ">

      <div className="bg-white rounded-xl overflow-hidden w-140 max-w-135 h-95 ">

        {/* RESPONSIVE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* IMAGE */}
          <div className="">
            <img
              className="w-60 h-95 object-cover"
              src="https://images.openai.com/static-rsc-4/kPRRMVj25Tf6tQkyUUyFY9LyvibPLIBt41FHiawPju7obR_BFKjRu3N5Y6Mu6J5P6Sfipx51o5VooHSz0UjdumgKRuL44eJ8o0T9YTllaXoqP9gCxZ1aA0u_IuHtt1U1TfvzYE1c-UIxHzlJWIi9lLA9siiCXRGIQhz5CWLJPGXuiZZp7fw5fmRYneBr1Nx6"
              alt="perfume"
            />
          </div>

          {/* CONTENT */}
          <div className="p-6 flex flex-col justify-center w-60 h-93">

            <p className="text-sm tracking-[0.3em] text-gray-400 uppercase">
              Perfume
            </p>

            <h1 className="text-xl md:text-3xl font-bold text-black mt-2">
              Gabrielle Essence Eau De Parfum
            </h1>

            <p className="mt-3 text-gray-400 text-sm  md:">
              A floral, solar and voluptuous interpretation composed by Oliver Polge Prefume-creator of the House of CHANEL.
            </p>

            {/* PRICE */}
            <div className="flex items-center gap-4 mt-4">
              <h2 className="text-[#447B66] text-2xl md:text-3xl font-bold">
                $149.99
              </h2>
              <del className="text-gray-400 text-sm">$169.99</del>
            </div>

            {/* BUTTON */}
            <button className="bg-[#4D8570] text-white w-full md:w-60 py-3 rounded-xl border-2 border-[#3f6f5d] hover:bg-[#3f6f5d] transition mt-5 flex items-center justify-center gap-2">
              🛒 Add to Cart
            </button>

          </div>

        </div>
      </div>

    </div>
  )
}

export default App