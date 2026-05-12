import { useEffect } from 'react'
import AOS from 'aos'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Trainers from './components/Trainers'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    })
  }, [])

  return (
    <div className="min-h-screen  max-w-screen overflow-x-hidden ">
      <Header />
      <Hero />
      <About />
      <Services />
      <Trainers />
      <Contact />
      <Footer />
    </div>
  )
}

export default App