import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import BrandsCarousel from './components/BrandsCarousel/BrandsCarousel'
import Catalog from './components/Catalog/Catalog'
import AboutUs from './components/AboutUs/AboutUs'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <BrandsCarousel />
        <Catalog />
        <AboutUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
