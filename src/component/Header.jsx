import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {

 const  [isOpen, setIsOpen] = useState(false)

    const handleIsOpen = () => {
        setIsOpen(true)
    }

    const handleIsClose = () => {
        setIsOpen(false)
    }
  return (
    <>
      {/* ------ Desktop View (Screen >= sm) ------ */}
      <div className="hidden sm:flex justify-between py-2 px-12 bg-[#1B1B1B] text-[#D8D8D8] items-center">
        <h1 className="text-[18px] font-semibold">Shuuriye</h1>
        <ul className="text-[16px] font-semibold flex gap-5">
         <li><Link to="/">Home</Link></li>
          <li><Link to="/About">About</Link></li>
          <Link to="/Contact"><li><i className="fa-solid fa-phone"></i> Contact</li></Link>
        </ul>
      </div>

      {/* ------ Mobile View (Screen < sm) ------ */}
      <div className="flex justify-between items-center py-2 px-6 bg-[#1B1B1B] text-[#D8D8D8] sm:hidden">
        {/* Left: Logo is hidden on mobile */}
        <div>  <h1 className="text-[18px] font-semibold">Shuuriye</h1></div>

        {/* Right: Icons - adigaa control ka leh midka muuqda */}
        <i  style={{display: isOpen === true ? "none" : ""}}  onClick={handleIsOpen} className="fa-solid fa-bars text-xl"></i>
        <i style={{display: isOpen === true ? "block" : ""}} onClick={handleIsClose}  className="fa-solid fa-xmark text-xl hidden"></i>
      </div>

      {/* Mobile menu (optional if toggled) */}
      <div style={{display: isOpen === true ? "flex" : ""}} className="hidden transition-all duration-700">
        <div className="sm:hidden ml-[40%]  mb-10 mt-10">
        <ul className="space-y-6 text-[16px] font-semibold">
       <li><Link to="/">Home</Link></li>

          <li>About</li>
          <li><i className="fa-solid fa-phone"></i> Contact</li>
        </ul>
      </div>
      </div>
    </>
  );
}

export default Header;
