import FoodImg from './FoodImg.jsx'
import { IconApple, IconPlay, IconStar } from './Icons.jsx'
import { IMG } from '../data.js'

export default function Promo() {
  return (
    <section className="promo" id="app" aria-labelledby="promo-title">
      <div className="container promo-grid">
        <div className="promo-copy">
          <h2 id="promo-title">
            Our app: faster than
            <br /> the delivery scooter.
          </h2>
          <p>
            Live order tracking, your usuals one tap away, and wok points with
            every order. Rice not included with the app, unfortunately.
          </p>

          <div className="store-btns">
            <a
              className="store-btn"
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
            >
              <IconApple size={22} />
              <span>
                <small>Download on the</small>
                App Store
              </span>
            </a>
            <a
              className="store-btn"
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
            >
              <IconPlay size={20} />
              <span>
                <small>Get it on</small>
                Google Play
              </span>
            </a>
          </div>

          <div className="promo-proof">
            <span className="stars" aria-label="Rated 4.9 out of 5">
              {[0, 1, 2, 3, 4].map((i) => (
                <IconStar key={i} size={15} />
              ))}
            </span>
            <span className="proof-text">4.9 · rated by 2,000+ dinner guests</span>
          </div>
        </div>

        <div className="promo-visual">
          <div className="phone">
            <div className="phone-screen">
              <FoodImg
                src={IMG.noodleBowl}
                alt="Prawn chow mein in the Wok & Roll app"
                className="phone-img"
              />
              <div className="phone-card">
                <h3>Prawn Chow Mein</h3>
                <p>Out for delivery · 12 min away</p>
                <div className="phone-track" aria-hidden="true">
                  <span />
                </div>
                <div className="mock-btn">Track order</div>
              </div>
            </div>
          </div>
          <FoodImg className="float-photo fp1" src={IMG.icedTea} alt="" />
          <FoodImg className="float-photo fp2" src={IMG.dumplings} alt="" />
        </div>
      </div>
    </section>
  )
}