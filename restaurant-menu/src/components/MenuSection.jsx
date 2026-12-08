import { useState } from 'react'
import FoodImg from './FoodImg.jsx'
import { IconPlus } from './Icons.jsx'
import { IMG, menu } from '../data.js'

export default function MenuSection({ onAdd }) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? menu : menu.slice(0, 6)

  return (
    <section className="menu-sec" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <h2 className="section-title center" id="menu-title">
          Our regular <span className="hl hl-green">menu</span>
        </h2>

        <div className="menu-photos">
          <FoodImg
            src={IMG.plated}
            alt="Freshly plated dishes on the pass, ready for the dining room"
            className="photo"
          />
          <FoodImg
            src={IMG.table}
            alt="A table set for dinner in the dining room"
            className="photo"
          />
        </div>

        <ul className="menu-list">
          {shown.map((item) => (
            <li className="menu-item" key={item.name}>
              <FoodImg className="mi-thumb" src={item.img} alt={item.name} />
              <div className="mi-copy">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
              <span className="mi-dots" aria-hidden="true" />
              <span className="mi-price">€{item.price}</span>
              <button
                className="mi-add"
                aria-label={`Add ${item.name} to cart`}
                onClick={() => onAdd(item)}
              >
                <IconPlus size={16} />
              </button>
            </li>
          ))}
        </ul>

        <div className="center menu-more">
          <button className="btn btn-yellow" onClick={() => setExpanded((v) => !v)}>
            {expanded ? 'Show less' : `View all ${menu.length} dishes`}
          </button>
        </div>
      </div>
    </section>
  )
}