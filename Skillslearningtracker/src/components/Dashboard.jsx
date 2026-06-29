import React, { useState } from 'react';
import { Flame, LeafyGreen } from "lucide-react";

const Dashboard = () => {

  const [progress, SetProgress] = useState(75);

  const increaseProgress = () => {
    if (progress < 100) {
      SetProgress(progress + 5);
    }
  };

  const decreaseProgress = () => {
    if (progress > 0) {
      SetProgress(progress - 5);
    }
  };

  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const offSet = circumference - (progress / 100) * circumference;

  const cards = [
    { title: "Guitar", hours: "32h", color: "bg-purple-500", p:" 🔥8 days Streak"
      },
    { title: "TypeScript", hours: "18h", color: "bg-blue-500",  p:"🔥3 days Streak" },
    { title: "Cooking", hours: "12h", color: "bg-red-500",   p:"12 days Streak"},
  ];

 
    const data = Array.from(
  { length: 84 },
  () => Math.floor(Math.random() * 4)
);

const getColor = (level) => {

  if (level === 0) return "bg-gray-100";

  if (level === 1) return "bg-emerald-100";

  if (level === 2) return "bg-emerald-300";

  if (level === 3) return "bg-emerald-500";

  if (level === 4) return "bg-emerald-600";

  if (level === 5) return "bg-emerald-700";
  return "bg-emerald-800";
};

  return (
    <div className='min-h-screen bg-gray-100 '>

      <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>

        {/* LEFT CARD */}
        <div className='bg-white rounded-3xl p-3 shadow '>

          <p className='text-[#3B8D74] font-semibold text-sm uppercase p-1 text-left'>
            Most Practiced
          </p>

          <h1 className='text-3xl font-bold '>Spanish</h1>

          {/* CIRCLE */}
          <div className='flex justify-center p-1 mx-auto'>
            <div className='relative w-37 h-37'>

              <svg className="w-40 h-40 -rotate-90">

                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="#E7F6E9"
                  strokeWidth="10"
                  fill="none"
                />

                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="#0A9669"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={offSet}
                  strokeLinecap="round"
                />

              </svg>

              <div className='absolute inset-0 flex flex-col items-center justify-center '>
                <h2 className='text-4xl font-bold'>{progress}%</h2>
                <p className='text-gray-700 text-sm'>Of Weekly Goal</p>
              </div>

            </div>
          </div>

          {/* STATS CARD */}
          <div className="bg-white  p-4    ">
           <div className='flex justify-between '>
            {/* TOTAL HOURS */}
            <div className="text-center rounded-xxxl border-8   border-[#FAFAF8] bg-[#FAFAF8]  ">
              <h2 className="text-3xl font-bold w-26 gap-4 text-gray-800 ">47.5h</h2>
              <p className="text-gray-400 text-sm">Total Hours</p>
            </div>

            {/* DAY STREAK */}
            <div className="text-center rounded-b-xxxl border-8  border-[#FAFAF8] bg-[#FAFAF8] ">
              <h2 className="text-3xl font-bold w-20 gap-4 text-gray-800">🔥12</h2>
              <p className="text-gray-400 text-sm">Day Streak</p>
            </div>
            
          </div>
            <p className='text-gray-400 text-sm mt-4'>Last Sessions: yesterday ---- 45min</p>
            </div>

             {/* BUTTONS
          <div className='flex gap-4 justify-center mt-6'>

            <button
              onClick={increaseProgress}
              className='bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl'
            >
              Increase
            </button>

            <button
              onClick={decreaseProgress}
              className='bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl'
            >
              Decrease
            </button>

          </div> */}



        </div>

       {/* RIGHT SIDE */}
<div className='lg:col-span-3 space-y-6'>

  {/* CARDS */}
  <div className='grid grid-cols-1 md:grid-cols-3 gap-4 w-full'>
    {cards.map((item, index) => (
      <div key={index} className='bg-white rounded-2xl shadow-sm p-5'>
        <div className='flex items-center gap-7'>
          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
          <p className='text-gray-500 font-medium'>{item.title}</p>
        </div>
        <h2 className='text-4xl font-bold mt-4'>{item.hours}</h2>
        <h2 className='text-gray-800'>{item.p}</h2>
      </div>
    ))}
  </div>

  {/* ACTIVITY */}
  <div className='bg-white p-4 rounded-2xl shadow'>

    <div className='flex justify-between items-center mb-3'>
      <h1 className='text-xl font-bold'>Practice Activity</h1>
      <h2 className='text-sm text-[#9E9F9B]'>Last 18 weeks</h2>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4px' }}>
      {data.map((level, i) => (
        <div
          key={i}
          className={`w-16 h-15 rounded-sm border border-gray-200 ${getColor(level)}`}
        ></div>
      ))}
    </div>

    {/* LEGEND */}
    <div className='flex justify-end items-center gap-2 mt-4'>
      <span className='text-sm text-gray-400'>Less</span>
      <div className='w-4 h-4 rounded bg-gray-100'></div>
      <div className='w-4 h-4 rounded bg-green-300'></div>
      <div className='w-4 h-4 rounded bg-green-500'></div>
      <div className='w-4 h-4 rounded bg-green-700'></div>
      <span className='text-sm text-gray-400'>More</span>
    </div>

  </div>

</div>





<br/>




</div>


            <div className="bg-white p-6 rounded-2xl shadow ">

  {/* HEADER */}
  <div className="flex justify-between items-center">

    {/* LEFT SIDE (title + circle) */}
    <div className="flex items-center gap-2">
      
      
      <h1 className="font-bold text-xl">
        Recent Session
      </h1>

    </div> 
    <br/>

    {/* RIGHT SIDE */}
    <h1 className="text-green-600 cursor-pointer p-6 ">
      View All
    </h1>
 
  </div>
  <div className="flex items-center gap-2">

  {/* circle */}
  <div className="w-3 h-3 rounded-full bg-green-500"></div>

  {/* text */}
  <h1 className="text-2xl font-bold">
    Spanish
  </h1>
<div class="flex items-center justify-between w-full">
  
  <div class="flex items-center gap-2">
    <span class="w-2 h-2 flex"></span>
    <span class="font-bold"></span>
  </div>

  <div class="text-gray-500">
    <span className='text-black'>45 min</span>
    <span class="ml-4 text-gray-400">Today</span>
  </div>
</div>
</div>
</div>
          </div>
          
          
        


        

     
  );
};

export default Dashboard;