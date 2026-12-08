import { useState } from 'react'
import FoodImg from './FoodImg.jsx'
import {
  IconArrowRight,
  IconCheck,
  IconFacebook,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
  IconXSocial,
  IconYoutube,
} from './Icons.jsx'
import { IMG } from '../data.js'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [ok, setOk] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity()
      return
    }
    setOk(true)
  }

  return (
    <footer className="footer" id="footer">
      <div className="container footer-grid">
        <div className="f-brand">
          <a className="logo light" href="#top">
            Wok<span className="logo-amp">&</span>Roll
          </a>
          <h3>
            Subscribe our <em>newsletter</em>
          </h3>
          <p>Seasonal menus, wok nights and dumpling workshops — once a month.</p>

          <form className="newsletter" onSubmit={subscribe}>
            <label className="sr-only" htmlFor="nl-email">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button aria-label="Subscribe to newsletter">
              {ok ? <IconCheck size={17} /> : <IconArrowRight size={17} />}
            </button>
          </form>
          {ok && (
            <p className="nl-ok" role="status">
              Grazie! See you in your inbox.
            </p>
          )}

          <div className="socials">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <IconFacebook size={16} />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <IconInstagram size={16} />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              <IconXSocial size={16} />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <IconYoutube size={16} />
            </a>
          </div>
        </div>

        <nav className="f-col" aria-label="Services">
          <h4>Services</h4>
          <a href="#reservation">Table booking</a>
          <a href="#popular">Online ordering</a>
          <a href="#app">Delivery</a>
          <a href="#menu">Full menu</a>
        </nav>

        <nav className="f-col" aria-label="House">
          <h4>House</h4>
          <a href="#top">Our story</a>
          <a href="#popular">Popular dishes</a>
          <a href="#menu">Regular menu</a>
          <a href="#reservation">Reservations</a>
        </nav>

        <div className="f-col f-visit">
          <h4>Visit</h4>
          <p>
            <IconMapPin size={15} /> 88 Charcoal Lane, Soho, London
          </p>
          <p>
            <IconPhone size={15} /> <a href="tel:+442071234567">+44 20 7123 4567</a>
          </p>
          <p>
            <IconMail size={15} /> <a href="mailto:ciao@wokandroll.example">ciao@wokandroll.example</a>
          </p>
          <p className="f-hours">Tue–Sun · 12:00–23:00</p>
        </div>

        <div className="f-collage">
          <FoodImg src={IMG.friedRice} alt="Egg fried rice, plated" />
          <FoodImg src={IMG.dumplings} alt="Steamed dumplings in the bamboo steamer" />
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Wok & Roll. All rights reserved.</p>
        <p>Charcoal woks, open flame, zero shortcuts.</p>
      </div>
    </footer>
  )
}