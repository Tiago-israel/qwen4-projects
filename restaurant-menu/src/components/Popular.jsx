import { useState } from 'react'
import FoodImg from './FoodImg.jsx'
import { IconCart, IconCheck, IconChevronL, IconChevronR } from './Icons.jsx'
import { popular } from '../data.js'

function DishCard({ item, index, onAdd }) {
  const [added, setAdded] = useState(false)

  const add = () => {
    onAdd(item)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="dish-card" style={{ '--i': index }}>
      {item.tag && <span className="dish-tag">{item.tag}</span>}
      <div className="dish-img">
        <FoodImg src={item.img} alt={item.name} />
      </div>
      <div className="dish-body">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <div className="dish-foot">
          <span className="price">€{item.price}</span>
          <button
            className={`btn btn-sm ${added ? 'btn-yellow' : 'btn-outline'}`}
            onClick={add}
          >
            {added ? (
              <>
                Added <IconCheck size={15} />
              </>
            ) : (
              <>
                Add <IconCart size={15} />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Popular({ onAdd }) {
  const [start, setStart] = useState(0)
  const shift = (dir) =>
    setStart((s) => (s + dir + popular.length) % popular.length)
  const shown = [0, 1, 2].map((off) => popular[(start + off) % popular.length])

  return (
    <section className="popular" id="popular" aria-labelledby="popular-title">
      <div className="container">
        <div className="section-head">
          <h2 id="popular-title">
            Our <span className="hl hl-red">popular</span> dishes
          </h2>
          <div className="carousel-btns">
            <button aria-label="Previous dishes" onClick={() => shift(-1)}>
              <IconChevronL size={17} />
            </button>
            <button aria-label="Next dishes" onClick={() => shift(1)}>
              <IconChevronR size={17} />
            </button>
          </div>
        </div>

        <div className="dish-grid">
          {shown.map((item, i) => (
            <DishCard key={item.id} item={item} index={i} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  )
}