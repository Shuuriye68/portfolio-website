import img from "../img/moha.png";
import { useNavigate } from "react-router-dom";
function BackEvents(){
      const navigate = useNavigate()

  const handleClose = () => {
    navigate("/")
  }
    return <>
    <div className="bg-black pt-20 pb-20">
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
        
            </div>
              <button
          onClick={handleClose}
          className="px-5 py-2 ml-[35%] sm:ml-[45%] border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10 font-semibold "  >
          Close
        </button>
    </div>
    
    </>
}
export default BackEvents