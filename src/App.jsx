import { useEffect } from "react"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import AOS from 'aos'
import 'aos/dist/aos.css'
import About from "./components/About"
import Services from "./components/Services"
import Company from "./components/Company"
import Testimonials from "./components/Testimonial"
import Contact from "./components/Contact"
import Footer from "./components/Footer"


const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
      delay: 200,
      easing: 'ease-in-out'
    });
  }, []);
  return (
    <div className="bg-[#F1F4F5]">
      <Navbar />
      <Hero />
      <About />
      <Company />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App