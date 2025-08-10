import { Link } from "react-router-dom"
import Header from "../component/Header"
import img from "../img/moha.png"



function Home(){
    return <>

    <div className="bg-[#1E1E2F]">
    <div className="grid grid-cols-2    sm:flex  pt-20 justify-between px-20  items-center">
        {/* left */}
 <div className=" space-y-5">
<h1 className="text-2xl sm:text-4xl font-bold text-white mb-4">
  Hi, I'm Mohamed 👋
</h1>

<p className="text-sm sm:text-lg text-gray-300 max-w-[100%] sm:max-w-xl">
  I'm a passionate, creative, detail-oriented, front-end developer with a love for clean code.
</p>



 <Link to="/xog">
      <button className="w-[110px] sm:px-15 py-2  border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10">
        View More
      </button>
    </Link>
  </div>
{/* right */}
<div className="w-[100%]  ml-20  sm:w-[300px] h-[300px] border-[] rounded-full overflow-hidden">
    <img src={img} alt="" />
</div>
  
  
    </div>
    {/* Events */}
    <h1 className="text-center text-white mb-10 font-semibold mt-[10%]">I have participated in several events to enhance my skills and experience.</h1>
    <div className="flex justify-center gap-20 flex-wrap pb-10 ">

      <div className="w-[200px] h-[230px]  bg-white rounded-lg">
        <img src={img} alt="" className="w-[70px] h-[70px] bg-blue-500 rounded-full  overflow-hidden ml-[33%] mt-6" />
        <h3 className="text-[12px] font-semibold text-center mt-5">How to Change Your Life</h3>
        <p className="text-[8px] w-[90%] text-center ml-2 mt-2">Change your life by setting clear goals, building good habits, staying consistent,  </p>

       {/* stars */}
       <div className="text-center mt-2">
      
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        
       </div>
      </div>
      {/* Conflict Resolution */}
      <div className="w-[200px] h-[230px]  bg-white rounded-lg">
        <img src={img} alt="" className="w-[70px] h-[70px] bg-blue-500 rounded-full  overflow-hidden ml-[33%] mt-6" />
        <h3 className="text-[12px] font-semibold text-center mt-5">Conflict Resolution</h3>
        <p className="text-[8px] w-[90%] text-center ml-2 mt-2">Conflict resolution means solving disagreements peacefully by listening,   </p>

       {/* stars */}
       <div className="text-center mt-2">
      
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        
       </div>
      </div>
      {/* How to Manage Your Money */}
      <div className="w-[200px] h-[230px]  bg-white rounded-lg">
        <img src={img} alt="" className="w-[70px] h-[70px] bg-blue-500 rounded-full  overflow-hidden ml-[33%] mt-6" />
        <h3 className="text-[12px] font-semibold text-center mt-5">How to Manage Your Money</h3>
        <p className="text-[8px] w-[90%] text-center ml-2 mt-2">Save a portion of your earnings regularly, avoid unnecessary debt, and spend wisely on needs before wants  </p>

       {/* stars */}
       <div className="text-center mt-2">
      
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        
       </div>
      </div>
      {/* Decisions That Drive Success */}
      <div className="w-[200px] h-[230px]  bg-white rounded-lg">
        <img src={img} alt="" className="w-[70px] h-[70px] bg-blue-500 rounded-full  overflow-hidden ml-[33%] mt-6" />
        <h3 className="text-[12px] font-semibold text-center mt-5">Decisions That Drive Success</h3>
        <p className="text-[8px] w-[90%] text-center ml-2 mt-2"> Make your decisions wisely, stay consistent, and work hard to achieve lasting success.  </p>

       {/* stars */}
       <div className="text-center mt-2">
      
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-yellow-500"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        <i class="fa-solid fa-star text-gray-200"></i>
        
       </div>
      </div>
      {/* end */}

    </div>

     <Link to="/BackEvents">
      <button className="px-5 py-2  mb-5 ml-[34%] sm:ml-[45%] border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10">
        View More
      </button>
    </Link>

    {/* coment */}
    <div className="">
  {/* coment */}
 <div className="flex gap-5 justify-center flex-wrap pb-20 pt-10">
  {/* Card 1 */}
  <div className="bg-white w-[90%] sm:w-[400px] h-[100px] rounded-lg relative flex">
    <img src={img} className="w-[70px] h-[70px] bg-blue-500 rounded-full absolute top-5 left-5" />
    <p className="ml-24 mt-8">You are great at conflict resolution</p>
  </div>

  {/* Card 2 */}
  <div className="bg-white w-[90%] sm:w-[400px] h-[100px] rounded-lg relative flex">
    <img src={img} className="w-[70px] h-[70px] bg-blue-500 rounded-full absolute top-5 left-5" />
    <p className="ml-24 mt-8">Money management is your strength</p>
  </div>
  {/* Card 3 */}
  <div className="bg-white w-[90%] sm:w-[400px] h-[100px] rounded-lg relative flex">
    <img src={img} className="w-[70px] h-[70px] bg-blue-500 rounded-full absolute top-5 left-5" />
    <p className="ml-24 mt-8">You inspire life-changing habits</p>
  </div>
  
</div>



     

    </div>

     <div className="bg-[#1B1B1B]  text-white px-6 py-10 md:flex md:justify-between md:px-[30px] md:py-[30px] gap-10">
      
      {/* Qeybta 1aad */}
      <div className="mb-10 md:mb-0">
        <h1 className="text-[28px] md:text-[32px] font-bold">INFORMATION</h1>
        <p className="w-full md:w-[230px] mt-6 ml-2 md:ml-10">
          Welcome To Insurevibe.com — My Personal Website Blog. This website makes reviews about sports...
        </p>
      </div>

      {/* Qeybta 2aad */}
      <div className="mb-10 md:mb-0">
        <h1 className="text-[28px] md:text-[32px] font-bold">ACCOUN</h1>
        <ul className="ml-4 mt-2 space-y-1">
          <li>My accoun</li>
          <li>My others</li>
          <li>Returs</li>
          <li>Shipping </li>
          <li>My ....</li>
        </ul>
      </div>

      {/* Qeybta 3aad */}
      <div className="mb-10 md:mb-0">
        <h1 className="text-[28px] md:text-[32px] font-bold">Quick Links</h1>
        <ul className="ml-4 mt-2 space-y-1">
          <li>Privacy Policy</li>
          <li>Terms &</li>
          <li>Conditions</li>
          <li>Disclaimer</li>
        </ul>
      </div>

      {/* Qeybta 4aad */}
      <div>
        <h1 className="text-[28px] md:text-[32px] font-bold">Follow Us</h1>
        <div className="flex items-center gap-4 mt-4 ml-2">
          <i className="fa-brands fa-square-facebook text-[32px] text-white"></i>
          <i className="fa-brands fa-square-youtube text-red-600 text-[32px]"></i>
          <i className="fa-brands fa-square-x-twitter text-[32px] text-white"></i>
        </div>
      </div>

    </div>

    </div>


    

   
    
    </>
}
export default Home