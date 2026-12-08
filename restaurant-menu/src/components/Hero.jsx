import FoodImg from './FoodImg.jsx'
import { IconArrowRight, IconClock, IconStar } from './Icons.jsx'
import { IMG } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            Wok-fired flavour,
            <br />
            <em>straight to your table.</em>
          </h1>
          <p>
            High heat, fresh aromatics and rice straight off the charcoal wok —
            street-food classics, served the way the night markets do it.
          </p>
          <div className="hero-cta">
            <a className="btn btn-yellow" href="#popular">
              See the menu <IconArrowRight size={17} />
            </a>
            <a className="btn btn-ghost" href="#reservation">
              Book a table
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="plate-ring" aria-hidden="true" />
          <FoodImg
            src={IMG.ramen}
            alt="Wok noodle bowl with prawn, egg and greens, chopsticks resting on top"
            className="hero-plate"
          />
          <div className="chip chip-rating">
            <IconStar size={15} /> <strong>4.9</strong> rating
          </div>
          <div className="chip chip-time">
            <IconClock size={15} /> 30-min delivery
          </div>
        </div>
      </div>
    </section>
  )
}