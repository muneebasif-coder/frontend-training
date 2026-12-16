import { useSearchParams } from 'react-router-dom'
import CarCard from './CarCard.jsx'

function CarList({ cars, favs, onToggleFav }) {
  const [params, setParams] = useSearchParams()
  const make = params.get('make') || ''
  const sort = params.get('sort') || ''

  const makes = [...new Set(cars.map(car => car.make))]
  const shown = cars.filter(car => make === '' || car.make === make)

  if (sort === 'low') shown.sort((a, b) => a.price - b.price)
  if (sort === 'high') shown.sort((a, b) => b.price - a.price)

  function setFilter(e) {
    const next = new URLSearchParams(params)
    if (e.target.value) {
      next.set(e.target.name, e.target.value)
    } else {
      next.delete(e.target.name)
    }
    setParams(next)
  }

  return (
    <section>
      <h2>Cars</h2>
      <label htmlFor="make">Make </label>
      <select id="make" name="make" value={make} onChange={setFilter}>
        <option value="">All</option>
        {makes.map(name => <option key={name}>{name}</option>)}
      </select>

      <label htmlFor="sort"> Sort by price </label>
      <select id="sort" name="sort" value={sort} onChange={setFilter}>
        <option value="">None</option>
        <option value="low">Low to high</option>
        <option value="high">High to low</option>
      </select>

      {shown.length === 0 && <p>No cars found.</p>}
      {shown.map(car => (
        <CarCard key={car.id} car={car} isFav={favs.includes(car.id)} onToggleFav={onToggleFav} />
      ))}
    </section>
  )
}

export default CarList
