import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from './AppContext.jsx'
import CarCard from './CarCard.jsx'
import { useDebounce } from './useDebounce.js'

function CarList({ cars, favs, onToggleFav }) {
  const [params, setParams] = useSearchParams()
  const make = params.get('make') || ''
  const sort = params.get('sort') || ''
  const [search, setSearch] = useState('')
  const query = useDebounce(search, 300).toLowerCase()
  const { t } = useApp()

  const makes = [...new Set(cars.map(car => car.make))]
  const shown = cars.filter(car =>
    (make === '' || car.make === make) &&
    `${car.make} ${car.model}`.toLowerCase().includes(query)
  )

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
      <h2>{t('cars')}</h2>
      <label htmlFor="search">{t('search')} </label>
      <input id="search" value={search} onChange={e => setSearch(e.target.value)} />

      <label htmlFor="make"> {t('make')} </label>
      <select id="make" name="make" value={make} onChange={setFilter}>
        <option value="">{t('all')}</option>
        {makes.map(name => <option key={name}>{name}</option>)}
      </select>

      <label htmlFor="sort"> {t('sortByPrice')} </label>
      <select id="sort" name="sort" value={sort} onChange={setFilter}>
        <option value="">{t('none')}</option>
        <option value="low">{t('lowToHigh')}</option>
        <option value="high">{t('highToLow')}</option>
      </select>

      {shown.length === 0 && <p>{t('noCars')}</p>}
      {shown.map(car => (
        <CarCard key={car.id} car={car} isFav={favs.includes(car.id)} onToggleFav={onToggleFav} />
      ))}
    </section>
  )
}

export default CarList
