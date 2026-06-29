import React from 'react'
import img1 from '../images/image.png'
import img2 from '../images/00895e61-9afe-49d1-9e6a-ce54802ef9a3.png'
import img3 from '../images/55c43061bddd5f3f24177ca0992a64ffc5ae6461.png'
import img4 from '../images/24145a87a83094c36f4e3369ee77b28c5a5a2627.png'
import img5 from '../images/fc672931c36bcaf0da6fa7972cc32bfb21ee9d37.png'
import img6 from '../images/82abde37-d5bb-4a54-a2b9-07b9d70f8c64.png'
import { useNavigate } from 'react-router-dom'

function Profile() {

  const navigate = useNavigate();

  const profiles = [
    { id: 1, name: "Murat", img: img2 },
    { id: 2, name: "Umut", img: img3 },
    { id: 3, name: "Kemal", img: img4 },
    { id: 4, name: "Çocuk", img: img5 },
  ]

  return (
    <div className="min-h-screen w-full ">

      {/* Header */}
      <header className="w-full h-[80px] flex items-center px-6 md:px-20">
        <img src={img1} alt="Netflix Logo" />
      </header>

      {/* Title */}
      <div className="flex justify-center pt-16 md:pt-40">
        <h1 className="text-white text-2xl md:text-4xl font-semibold text-center">
          Kim izliyor?
        </h1>
      </div>

      {/* Profiles */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-10 md:mt-20 px-4">

        {/* Dynamic Profiles */}
        {profiles.map((p) => (
          <div key={p.id} className="flex flex-col items-center">

            <img
              src={p.img}
              alt={p.name}
              className="w-[120px] sm:w-[150px] md:w-[200px] h-[120px] sm:h-[150px] md:h-[200px] rounded-sm cursor-pointer hover:scale-105 transition duration-300"
              onClick={() => navigate("/Home")}
            />

            <p className="text-[#6D6D6EB2] mt-2">
              {p.name}
            </p>

          </div>
        ))}

        {/* Add Profile */}
        <div className="flex flex-col items-center">

          <img
            src={img6}
            alt="add profile"
            className="w-[90px] sm:w-[110px] md:w-[120px] h-[90px] sm:h-[110px] md:h-[120px] cursor-pointer hover:scale-105 transition duration-300"
          />

          <p className="text-[#6D6D6EB2] mt-3 text-center">
            Profil Ekle
          </p>

        </div>

      </div>

      {/* Manage Button */}
      <div className="flex justify-center mt-10 md:mt-16 pb-10">

        <div className="border border-[#808080] w-[250px] md:w-[308px] h-[53px] flex items-center justify-center">

          <button
            className="text-[#808080] hover:text-white transition"
            onClick={() => navigate("/Home")}
          >
            PROFİLLERİ YÖNET
          </button>

        </div>

      </div>

    </div>
  )
}

export default Profile