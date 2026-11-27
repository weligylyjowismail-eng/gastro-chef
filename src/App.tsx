import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Events from './components/Events'
import GastroChefSection from './components/GastroChefSection'
import Gallery from './components/Gallery'
import BanquetSection from './components/BanquetSection'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Events />
      <GastroChefSection />
      <Gallery />
      <BanquetSection />
      <Footer />
    </div>
  )
}

export default App