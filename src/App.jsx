import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductCategories from './components/ProductCategories'
import TechnologySolutions from './components/TechnologySolutions'
import Catalogue from './components/Catalogue'
import About from './components/About'
import Stats from './components/Stats'
import ClientStories from './components/ClientStories'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <ProductCategories />
      <TechnologySolutions />
      <Catalogue />
      <About />
      <Stats />
      <ClientStories />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App


