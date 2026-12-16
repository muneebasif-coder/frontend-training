import { useState } from 'react'
import CarCard from './CarCard.jsx'

function CarList({ cars }) {
  const [make, setMake] = useState('')
  const shown = cars.filter(car => make === '' || car.make === make)

  return (
    <section>
      <label htmlFor="make">Make </label>
      <select id="make" value={make} onChange={e => setMake(e.target.value)}>
        <option value="">All</option>
        <option value="Toyota">Toyota</option>
        <option value="Honda">Honda</option>
        <option value="Suzuki">Suzuki</option>
        <option value="Kia">Kia</option>
      </select>

      {shown.map(car => <CarCard key={car.id} car={car} />)}
    </section>
  )
}

export default CarList
