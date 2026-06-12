import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Video from "./components/Navbar/VideoSection/video";
import HeroSection from "./components/HeroSection/HeroSection";
import Image1 from "./components/Image1/Image1";
import Image2 from "./components/Image2/image";
import Image3 from "./components/Image3/image";
import Cards from "./Components/Cards/cards";
import Function from "./Components/Function/function";
import Features from "./Components/Features/features";
import Footer from "./Components/Footer/footer";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Video />
      <HeroSection />
      <Image1 />
      <Image2 />
      <Image3 />
      <Cards />
      <Function />
      <Features />
      <Footer />
    </>
  )
}

export default App
