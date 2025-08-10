import Header from "../component/Header"
import { useNavigate } from "react-router-dom"

function Xog() {
  const navigate = useNavigate()

  const handleClose = () => {
    navigate("/")
  }

  return (
    <>
    {/* shaashada */}
     <div className=" hidden sm:block bg-black text-white h-screen">
         <h1 className="text-2xl sm:text-2xl font-bold pt-10 ml-10">
        Salaam, waxaan ahay Maxamad 👋
      </h1>

      <div className="w-[500px] sm:text-[12px] ml-10 my-5">
        <p>
          Waxaan ahay horumariye (Front-end Developer) leh maskax hal-abuur leh, u heellan dhisida code-ka iyo naqshadeynta pageska si fudud.
        </p>

        <p>
          Marka laga reebo horumarinta web-ka, waxaan leeyahay xirfado kale sida naqshadeynta UI/UX, isticmaalka Figma, Photoshop iyo waliba faham aasaasi ah oo backend ah.
        </p>

        <p>
          Waxaan adeegsadaa qalabyo casri ah sida: <strong>Git</strong>, <strong>Tailwind CSS</strong>, <strong>React.js</strong> iyo <strong>VS Code</strong>. Waxaan aaminsanahay koboc joogto ah, wada shaqeyn iyo xalinta dhibaatooyinka.
        </p>

        <p>
          Waxaan diyaar u ahay inaan wax barto, fikrado cusub dhiso, iyo inaan koox fiican la shaqeeyo si loo gaaro yoolalka.
        </p>

        <button
          onClick={handleClose}
          className="px-5 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10 font-semibold"
        >
          Close
        </button>
      </div>
     </div>


     {/* mopile */}

     <div className="sm:hidden bg-black text-white h-screen">
         <h1 className="text-2xl font-bold pt-10 text-center">
        Salaam, waxaan ahay Maxamad 👋
      </h1>

      <div className="w-[320px] sm:text-[12px] ml-10  my-5 ">
        <p>
          Waxaan ahay horumariye (Front-end Developer) leh maskax hal-abuur leh, u heellan dhisida code-ka iyo naqshadeynta pageska si fudud.
        </p>

        <p>
          Marka laga reebo horumarinta web-ka, waxaan leeyahay xirfado kale sida naqshadeynta UI/UX, isticmaalka Figma, Photoshop iyo waliba faham aasaasi ah oo backend ah.
        </p>

        <p>
          Waxaan adeegsadaa qalabyo casri ah sida: <strong>Git</strong>, <strong>Tailwind CSS</strong>, <strong>React.js</strong> iyo <strong>VS Code</strong>. Waxaan aaminsanahay koboc joogto ah, wada shaqeyn iyo xalinta dhibaatooyinka.
        </p>

        <p>
          Waxaan diyaar u ahay inaan wax barto, fikrado cusub dhiso, iyo inaan koox fiican la shaqeeyo si loo gaaro yoolalka.
        </p>

        <button
          onClick={handleClose}
          className="px-5 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10 font-semibold "  >
          Close
        </button>
      </div>
     </div>
    </>
  )
}

export default Xog
