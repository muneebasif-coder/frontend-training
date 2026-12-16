import { useState } from 'react'
import CarCard from './CarCard.jsx'

function CarList({ cars }) {
  const [make, setMake] = useState('')
  const [sort, setSort] = useState('')
  const [favs, setFavs] = useState([])

  const makes = [...new Set(cars.map(car => car.make))]
  const shown = cars.filter(car => make === '' || car.make === make)

  if (sort === 'low') shown.sort((a, b) => a.price - b.price)
  if (sort === 'high') shown.sort((a, b) => b.price - a.price)

  function toggleFav(id) {
    if (favs.includes(id)) {
      setFavs(favs.filter(favId => favId !== id))
    } else {
      setFavs([...favs, id])
    }
  }

  return (
    <section>
      <h2>Cars</h2>
      <label htmlFor="make">Make </label>
      <select id="make" value={make} onChange={e => setMake(e.target.value)}>
        <option value="">All</option>
        {makes.map(name => <option key={name}>{name}</option>)}
      </select>

      <label htmlFor="sort"> Sort by price </label>
      <select id="sort" value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">None</option>
        <option value="low">Low to high</option>
        <option value="high">High to low</option>
      </select>

      {shown.map(car => (
        <CarCard key={car.id} car={car} isFav={favs.includes(car.id)} onToggleFav={toggleFav} />
      ))}
    </section>
  )
}

export default CarList
