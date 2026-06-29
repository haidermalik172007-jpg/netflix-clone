

export default function NavBar() {
  const handleClick = () => {
    alert("Login to your Skill Tracker account");
  };

  return (
    <nav className="bg-white text-black shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
    
        <div className="flex items-center gap-2">
        
          <h1 className="text-2xl font-bold tracking-wide ">
           📈 SkillTracker
          </h1>
        </div>

      
        <div className="flex items-center gap-4">
          <button
            onClick={handleClick}
            className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-lime-800 transition-colors font-bold "
          >
            + Log Session
          </button>

          
          <div className="w-10 h-10 border-2 border-black rounded-full flex items-center justify-center font-bold bg-gray-100">
            JD
          </div>
        </div>
      </div>
    </nav>
  );
}
