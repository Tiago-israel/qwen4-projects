import { useState } from 'react'
import FoodImg from './FoodImg.jsx'
import { IconCalendar, IconCheck, IconClock, IconUser } from './Icons.jsx'
import { IMG } from '../data.js'

const times = ['12:00', '12:30', '13:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00']

export default function BookingBar() {
  const [guests, setGuests] = useState('2')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('19:00')
  const [done, setDone] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setDone(`Table for ${guests} on ${date} at ${time} is held for 15 minutes.`)
  }

  return (
    <section className="booking" id="reservation" aria-labelledby="booking-title">
      <div className="booking-wrap">
        <FoodImg className="booking-deco left" src={IMG.dumplings} alt="" />
        <form className="booking-card" onSubmit={submit}>
          <div className="booking-head">
            <h2 id="booking-title">Book a table</h2>
            <p>Reserve in seconds — we hold your table for 15 minutes.</p>
          </div>

          {done ? (
            <p className="booking-done" role="status">
              <IconCheck size={18} /> Grazie! {done}
            </p>
          ) : (
            <div className="booking-fields">
              <label className="field" htmlFor="bk-guests">
                <span>
                  <IconUser size={15} /> Guests
                </span>
                <select
                  id="bk-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'person' : 'people'}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field" htmlFor="bk-date">
                <span>
                  <IconCalendar size={15} /> Date
                </span>
                <input
                  id="bk-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>

              <label className="field" htmlFor="bk-time">
                <span>
                  <IconClock size={15} /> Time
                </span>
                <select id="bk-time" value={time} onChange={(e) => setTime(e.target.value)}>
                  {times.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>

              <button className="btn btn-green" type="submit">
                Reserve now
              </button>
            </div>
          )}
        </form>
        <FoodImg className="booking-deco right" src={IMG.friedRice} alt="" />
      </div>
    </section>
  )
}