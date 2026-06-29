import React, { useEffect, useState } from 'react'
import img7 from '../images/image.png'
import img8 from '../images/preview.webp'
import img9 from '../images/preview (1).webp'
import img10 from '../images/preview (2).webp'
import img11 from '../images/preview (3).webp'
import img12 from '../images/preview (4).webp'
import img13 from '../images/fb4140c32a56388be7432a79d090258884034a01.png'
import img14 from '../images/5d26d90a89e8fd3393220e7702f4d20db97d550a.png'
import img15 from '../images/preview (6).webp'
import img16 from '../images/preview (8).webp'
import img17 from '../images/preview (9).webp'
import img18 from '../images/b50474891ad05037efa3cf796932d06dc35e31dc.png'
import img19 from '../images/d078031d7079989820f3b5e2e35851df26d4f572.png'
import img20 from '../images/81552cf7645b862c3fe6dbc94e1e4f73eb72d3ca.png'
import img21 from '../images/movie1.png'
import img22 from '../images/preview__10_-removebg-preview (1).png'
import img23 from '../images/d89d691466b2e6e53c9d56ace2e268579a7041b2 (1).png'
import img24 from '../images/73bee6c480b9bf352986bf42926efc5952ca001d.png'
import img25 from '../images/d837561bdc9d194a0eadf98f187a8531d0a81edc (1).png'
import img26 from '../images/74487721d278ffb303a53eed09763e5be1b8e081.png'
import img27 from '../images/0059e6a459cea50ed877978bca86c2b8c793d427.png'
import img28 from '../images/37e2f3b2160c14004d2099ffde0de950751ea466.png'
import img29 from '../images/46ed613f9f8484f35291dabfce0e5d24c1fc8d8d.png'
import img30 from '../images/bbc2a2569554f139e9f6ade5e216792073f87be3.png'
import img31 from '../images/8169c9ee63e62745a10d8406d021d8a3584278a0.png'
import img32 from '../images/68a766bdfe52ae39e11de841d80a506b42c20244.png'
import img33 from '../images/4a8842fe1d8875db404c7c97da3fbf38bc7ba3d4 (1).png'
import img34 from '../images/preview (11).webp'
import img35 from '../images/47d2e683b52f9cb8f4eea14f42a2b62799dbc950 (1).png'
import img36 from '../images/preview (13).webp'
import img37 from '../images/f39741a75c675aba88a0dc2de852572aa6534cbc.png'
import img38 from '../images/preview (14).webp'
import img39 from '../images/2eff3e00b29cbf19ce4c52b53b7d77a99849ef3b.png'
import img40 from '../images/preview (12).webp'
import img41 from '../images/dbe59b838b0c1d771942ccc38ce0cd6515386cc0.png'
import img42 from '../images/preview (15).webp'
import img43 from '../images/50aab38429af5dcdd821751596e284adb1eb959b.png'
import img44 from '../images/preview__16_-removebg-preview.png'
import img45 from '../images/e9ab7144c7d77e5b7d74e7c7fed59b63bbd72980.png'
import img46 from '../images/3afeec940352979f171584ace50326ba38d893ee.png'
import img47 from '../images/8551a6a9e1394c7d37d7717648a1aec9302d8da6.png'
import img48 from '../images/37e2f3b2160c14004d2099ffde0de950751ea466 (1).png'
import img49 from '../images/ce283b09972efa257c73a6b672ad2f2224bf5629.png'
import img50 from '../images/977a7e4a7779a241a36bd15b1ccf5e8537b7564c.png'
import img51 from '../images/f082bc62e30afe2c92eb2aa42ee41f66477f27e8.png'
import { useNavigate } from 'react-router-dom'

function Home() {

  const handleclick = () => {
  alert('hello')

    const [dropdownOpen, SetDropDownOpen ] = useState(false)
  
  useEffect (()=> {
    const handler =(e) => {
      if(dropdownRef.current && !dropdownRef.current.contains(e.target))
        SetDropDownOpen(false)
    }
    document.addEventListener('mousedown',handler)
    return () => document.removeEventListener
  },[])

}
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-black">
      <header className="absolute top-0 left-0 w-full h-[70px] md:h-[82px] flex items-center px-4 md:px-10 shadow-xl bg-[#141414] z-10">

        <div className="flex items-center w-full">

          {/* Logo */}
          <img
            src={img7}
            alt="Netflix Logo"
            className="w-[80px] md:w-[800px] "
          />

          {/* Nav Links - sirf desktop pe */}
          <ul className="hidden md:flex gap-6 -ml-120">
            <li className="text-white text-sm cursor-pointer hover:text-gray-300">AnaSayfa</li>
            <li className="text-white text-sm cursor-pointer hover:text-gray-300">Diziler</li>
            <li className="text-white text-sm cursor-pointer hover:text-gray-300">Filmler</li>
            <li className="text-white text-sm cursor-pointer hover:text-gray-300">Listem</li>
          </ul>

          {/* Right Icons */}
          <div className="flex items-center gap-2 md:gap-3 ml-auto">
            <img src={img8}  className='w-[16px] md:w-[20px] object-contain' />
            <img src={img9}  className='w-[36px] md:w-[52px] object-contain' />
            <img src={img10} className='w-[16px] md:w-[20px] object-contain' />
            <img src={img11} className='w-[16px] md:w-[20px] object-contain' />
            <img src={img12} className='w-[32px] md:w-[40px] object-contain' />
          </div>

        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <div className='relative w-full h-screen w-[1505px] h-[2723px] pt-[82px]'>

        {/* Background Image */}
        <img
          src={img13}
          alt="Hero Banner"
          className='w-full h-full '
        />

        {/* Dark gradient - neeche se fade */}
        <div className="absolute bottom-0 left-0 w-full h-[40%] bg-gradient-to-t from-black to-transparent" />

        {/* Hero Content */}
        <div className="absolute top-[90px] md:top-[120px] left-4 md:left-14 max-w-[90%] md:max-w-[650px]">

          <img
            src={img14}
            className='w-[160px] md:w-[408px] object-contain'
          />

          <div className='flex gap-3 mt-4 md:mt-6'>

            <img
              src={img15}
              className='w-[22px] h-[22px] md:w-[32px] md:h-[32px] object-contain flex-shrink-0 mt-1'
            />

            <div>

              <h1 className="text-white text-lg md:text-4xl font-extrabold leading-tight">
                Türkiye'de Bugün 4 Numara
              </h1>

              {/* Description - mobile pe thoda chhota */}
              <p className="text-white text-xs md:text-xl leading-relaxed mt-2 md:-mt-1 line-clamp-3 md:line-clamp-none">
                Küçük yaşta başının çaresine bakmayı öğrenen ve çok
                çalışarak iş dünyasında önemli bir konuma gelen Emir,
                bir gün sokak şarkıcısı bir kızla karşılaşır ve hayatı
                değişir.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-4 md:mt-">

                <button className="flex items-center justify-center gap-3 bg-white rounded
                                   px-4 h-[48px] md:h-[62px] md:w-[175px]">
                  <img src={img16} className="w-[22px] h-[22px] md:w-[32px] md:h-[32px] invert object-contain" />
                  <span className="text-black font-semibold text-sm md:text-base">Oynat</span>
                </button>

                <button className="flex items-center justify-center gap-3 bg-[#FFFFFF4D] rounded
                                   px-4 h-[48px] md:h-[62px] md:w-[276px]">
                  <img src={img17} className="w-[22px] h-[22px] md:w-[32px] md:h-[32px] invert object-contain" />
                  <span className="text-white font-semibold text-sm md:text-base">Daha Fazla Bilgi</span>
                </button>

              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ===== POPULAR SECTION ===== */}
      <div className='px-4 md:px-10 mt-[-180px] md:mt-[-10px] relative z-20'>

        <h1 className='text-white text-xl md:text-2xl font-semibold mb-3 md:mb- mt-10' >
          Netflix'te Popüler
        </h1>

        <div className="flex gap-2 md:gap-3  pb-2">
          {[img18, img19, img20, img21, img25].map((img, i) => (
            <img
              key={i}
              src={img}
              className="min-w-[150px] md:min-w-[285px] h-[100px] md:h-[160px] rounded-sm object-cover flex-shrink-0"
            />
          ))}
          <img
            src={img22}
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] mt-6 md:mt-10 cursor-pointer flex-shrink-0"
            onClick={handleclick}
          />
        </div>

      </div>

      {/* ===== CONTINUE WATCHING ===== */}
      <div className='px-4 md:px-10 mt-4 md:mt-14 pb-10'>

        <h1 className='text-white text-xl md:text-2xl font-semibold mb-3 md:mb-4'>
          Kemal, İzlemeye Devam Et
        </h1>

     <div className="flex gap-2 md:gap-1 pb-2 w-[1445px] h-[214px]">
  {[img23, img24, img26, img27, img28].map((img, i) => (
    <div key={i} className="flex flex-col flex-shrink-0 gap-1 ">  
      
      <img
        src={img}
        className="min-w-[150px] md:min-w-[290px] h-[100px] md:h-[160px] rounded-sm object-cover"
      />
      
      {/* Border line - image ke neeche */}
      <div className="w-[175px] h-[3px] bg-[#B9090B] rounded-full " />
      
    </div>
  ))}

   <img
            src={img22}
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] mt-6 md:mt-10 cursor-pointer flex-shrink-0"
            onClick={handleclick}
          />
        </div>
      </div>

       {/* ===== CONTINUE WATCHING ===== */}
      <div className='px-4 md:px-10 mt-10 md:-mt-16 pb-10'>

        <h1 className='text-white text-xl md:text-2xl font-semibold mb-3 md:mb-4'>
          Gündemdekiler
        </h1>

     <div className="flex gap-2 md:gap-4 pb-2">
  {[img18, img29, img19, img27, img28].map((img, i) => (
    <div key={i} className="flex flex-col flex-shrink-0 gap-2">  {/* gap-2 = space */}
      
      <img
        src={img}
        className="min-w-[150px] md:min-w-[290px] h-[100px] md:h-[160px] rounded-sm object-cover"
      />
      
       </div>
         ))}

   <img
            src={img22}
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] mt-6 md:mt-10 cursor-pointer flex-shrink-0"
            onClick={handleclick}
          />
        </div>
        <div className='w-[1445px] h-[575px] gap-5 mt-4'>
        <h1 className='font-[Netflix Sans] w-[286px] h-[33px] text-[#E5E5E5] text-xl md:text-2xl font-semibold mb-3 md:mb-4'>Netflix Orijinal İçerikleri</h1>

        <div className='w-[285px] h-[575px] rounded flex gap-3'>
          <img src={img30}
          />
          <img src={img32}
          />
          <img src={img31}
          />
          <img src={img33}
          />
          <img src ={img31}
          />
        </div>
      </div>
     <div className='w-[1445px] h-[248px] gap-10 mt-30'>
      <h1 className='w-[418px] h-[33px] text-[#E5E5E5] font-[Netflix Sans] text-xl md:text-2xl font-semibold mb-3 md:mb-4'>Türkiye'de Bugünün Top 10 Listesi</h1>
      <div className='flex '>
        <img src={img34}
        className='w-[82.62968444824219px] h-[190px] border-[5px] ml-10'
        />
        <img src={img35}
        className='w-[145px] h-[205px] -ml-[3px]'
        />

        <img src={img36}
        className='w-[138.10122680664062px]
        h-[190px] pt-[8px] pl-[13px]'
        />
        <img src={img37}
        className='w-[145px] h-[205px] ml-[0px]'
        />
        <div className='w-[285px] h-[205px] border-[5px] flex'>
        <img src={img38}
        className='w-[138.83287048339844px] h-[190px] pt-[8px] pl-[13px]'
        />
        <img src={img39}
        className='w-[145px] h-[205px]'
        />
        </div>
        <div className='w-[285px] h-[205px] flex border-[5px]'>
          <img src={img40}
          className='w-[156.1429443359375px] h-[190px] pt-[13px] pl-[13px]'
          /> 
          <img src={img41}
          className='w-[145px] h-[205px]'
          />
        </div>
        <div className='w-[285px] h-[205px] flex border-[5px]'>
         <img src={img42}
         className='w-[156.1429443359375px] h-[190px] pt-[13px] pl-[13px]' 
         />
         <img src={img37}
           className='w-[145px] h-[205px]'
         />
    
         <img
            src={img22}
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] mt-6 md:mt-10 cursor-pointer flex-shrink-0"
            onClick={handleclick}
          />
        </div>
      </div>
     </div>

     <div className='w-[1735px] h-[214px] '>
      <h1 className='font-[Netflix Sans] w-[146px] h-[33px] text-[#E5E5E5] text-xl md:text-2xl font-semibold mb-3 md:mb-4 mt-6 md:mt-8'>Yeniden İzle</h1>
     <div className='flex'> 
     <img src={img43}
     className='w-[285px] h-[171px] tl-[2px] bl-[2px] -ml-[140px]'
     />

     <img
            src={img44}
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] rounded-sm -ml-40 mt-8  md:mt-10 cursor-pointer flex-shrink-0 "
            onClick={handleclick}
          />

     <div className='gap-5 flex'>
       <img src={img43}
          className='w-[285px] h-[171px] rounded-sm '
          />
       
      <img src={img45}
      className='w-[285px] h-[171px]'
      />

      <img src={img46}
      className='w-[285px] h-[160px] rounded-sm'
      />

      <img src={img47}
      className='w-[285px] h-[160px] rounded-sm'
      />
    
    <img src={img46}
    className='w-[285px] h-[160px] tl-[2px] bl-[2px]'
    />
     </div>
     </div>
    </div>
  <div className='w-full px-4 md:px-10 mt-8'>

  <h1 className='text-xl md:text-2xl font-semibold text-[#E5E5E5] mb-4'>
    Listem
  </h1>

  <div className='flex gap-3  gap-4'>

    <img
      src={img48}
      className='w-[285px] h-[171px] rounded-sm '
    />

    <img
      src={img49}
      className='w-[285px] h-[171px] rounded-sm '
    />

    <img
      src={img50}
      className='w-[285px] h-[171px] rounded-sm '
    />

    <img
      src={img51}
      className='w-[285px] h-[171px] rounded-sm '
    />
   

   <img
      src={img48}
      className='w-[285px] h-[171px] rounded-sm '
    />
   

   <img
            src={img22}
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] mt-6 md:mt-10 cursor-pointer flex-shrink-0"
            onClick={handleclick}
          />
      
  </div>

</div></div>
</div>
 

      

   
  )
}

export default Home