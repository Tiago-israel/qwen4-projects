import { useState } from 'react'
import { IconCart, IconClose, IconMenu } from './Icons.jsx'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reservation', href: '#reservation' },
  { label: 'Delivery', href: '#app' },
  { label: 'Contact', href: '#footer' },
]

export default function Header({ cart }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#top" aria-label="Wok & Roll — home">
          Wok<span className="logo-amp">&</span>Roll
        </a>

        <nav
          id="main-nav"
          className={`main-nav${open ? ' open' : ''}`}
          aria-label="Primary"
        >
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={i === 0 ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn cart-btn"
            aria-label={`Cart, ${cart} item${cart === 1 ? '' : 's'}`}
          >
            <IconCart size={19} />
            {cart > 0 && <span className="cart-count">{cart}</span>}
          </button>
          <a className="btn btn-yellow btn-sm header-cta" href="#reservation">
            Order Now
          </a>
          <button
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}