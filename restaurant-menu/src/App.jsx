import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import BookingBar from './components/BookingBar.jsx'
import Popular from './components/Popular.jsx'
import MenuSection from './components/MenuSection.jsx'
import Promo from './components/Promo.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [cart, setCart] = useState(0)
  const add = () => setCart((c) => c + 1)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header cart={cart} />
      <main id="main">
        <Hero />
        <BookingBar />
        <Popular onAdd={add} />
        <MenuSection onAdd={add} />
        <Promo />
      </main>
      <Footer />
    </>
  )
}