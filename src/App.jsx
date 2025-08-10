// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact"
import Header from "./component/Header";
import Xog from "./pages/Xog"
import BackEvents from "./pages/BackEvents";

function App() {
  return <>
    <Header/>

   
      
       
  

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Xog" element={<Xog/>}/>
        <Route path="/BackEvents" element={<BackEvents/>} /> 
      </Routes>
  </>
   
  
}

export default App;
