import { useNavigate } from "react-router-dom"

function About() {
  const navigate = useNavigate() 

  const handleClose = () => {
    navigate("/")
  }

  return (
    <>
      {/* shaashada */}
      <div className="hidden sm:block bg-[#1E1E2F] text-white h-screen">
        <h1 className="text-2xl sm:text-2xl font-bold pt-10 ml-10">
          Salaam, waxaan ahay Maxamad 👋
        </h1>

        <div className="w-[500px] sm:text-[12px] ml-10 my-5">
          <p>
            Waxaan ahay horumariye (Front-end Developer) leh maskax hal-abuur leh,
            u heellan dhisida code-ka iyo naqshadeynta pageska si fudud.
          </p>
          <p>
            Marka laga reebo horumarinta web-ka, waxaan leeyahay xirfado kale sida
            naqshadeynta UI/UX, isticmaalka Figma, Photoshop iyo waliba faham
            aasaasi ah oo backend ah.
          </p>
          <p>
            Waxaan adeegsadaa qalabyo casri ah sida: <strong>Git</strong>,{" "}
            <strong>Tailwind CSS</strong>, <strong>React.js</strong> iyo{" "}
            <strong>VS Code</strong>. Waxaan aaminsanahay koboc joogto ah, wada
            shaqeyn iyo xalinta dhibaatooyinka.
          </p>
          <p>
            Waxaan diyaar u ahay inaan wax barto, fikrado cusub dhiso, iyo inaan
            koox fiican la shaqeeyo si loo gaaro yoolalka.
          </p>

          <button
            onClick={handleClose}
            className="px-5 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10 font-semibold"
          >
            Close
          </button>
        </div>
      </div>

      {/* mobile */}
      <div className="sm:hidden bg-black text-white h-screen">
        <h1 className="text-2xl font-bold pt-10 text-center">
          Salaam, waxaan ahay Maxamad 👋
        </h1>

        <div className="w-[320px] sm:text-[12px] ml-10  my-5 ">
          <p>
            Waxaan ahay horumariye (Front-end Developer) leh maskax hal-abuur leh,
            u heellan dhisida code-ka iyo naqshadeynta pageska si fudud.
          </p>
          <p>
            Marka laga reebo horumarinta web-ka, waxaan leeyahay xirfado kale sida
            naqshadeynta UI/UX, isticmaalka Figma, Photoshop iyo waliba faham
            aasaasi ah oo backend ah.
          </p>
          <p>
            Waxaan adeegsadaa qalabyo casri ah sida: <strong>Git</strong>,{" "}
            <strong>Tailwind CSS</strong>, <strong>React.js</strong> iyo{" "}
            <strong>VS Code</strong>. Waxaan aaminsanahay koboc joogto ah, wada
            shaqeyn iyo xalinta dhibaatooyinka.
          </p>
          <p>
            Waxaan diyaar u ahay inaan wax barto, fikrado cusub dhiso, iyo inaan
            koox fiican la shaqeeyo si loo gaaro yoolalka.
          </p>

          <button
            onClick={handleClose}
            className="px-5 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all mt-10 font-semibold"
          >
            Close
          </button>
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
    </>
  )
}

export default About
