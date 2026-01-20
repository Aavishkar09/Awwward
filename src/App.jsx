import './App.css'
import About from './Components/About'
import Contact from './Components/Contact'
import Feature from './Components/Feature'
import Footer from './Components/Footer'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import Story from './Components/Story'

function App() {


  return (
    <div className='relative min-h-screen w-screen overflow-x-hiddden'>
        <Navbar/>
        <Hero/>
        <About/>
        <Feature/>
        <Story/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default App
