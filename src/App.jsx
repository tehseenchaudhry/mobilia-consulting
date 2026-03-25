import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './component/common/Navbar'
import Footer from './component/common/Footer'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import LogIn from './component/common/LogIn'
import SignUp from './component/common/SignUp'
import Home from './pages/Home'
import ScrollToTop from './component/common/ScrollToTop'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function App() {
 useEffect(() => {
    AOS.init({
      duration: 1000,  
      once: true,       
      offset: 100      
    });
     }, []);



  return (
    <>
      <BrowserRouter>
      <ScrollToTop/>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/service' element={<Services />}/>
             <Route path='/about' element={<About/>}/>
             <Route path='/contact' element={<Contact/>}/>


             <Route path='/login' element={<LogIn/>}/>
             <Route path='/Signup' element={<SignUp/>}/>
        </Routes>
        <Footer />
      </BrowserRouter>



    </>
  )
}

export default App
