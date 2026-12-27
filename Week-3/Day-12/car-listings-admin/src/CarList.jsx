import { useDispatch, useSelector } from 'react-redux'
import { useApp } from './AppContext.jsx'
import CarCard from './CarCard.jsx'
import { setFilter, setPage } from './carsSlice.js'
import { useDebounce } from './useDebounce.js'

const pageSize = 5

function CarList({ favs, onToggleFav }) {
  const { items, filters, page } = useSelector(state => state.cars)
  const dispatch = useDispatch()
  const query = useDebounce(filters.search, 300).toLowerCase()
  const { t } = useApp()

  const makes = [...new Set(items.map(car => car.make))]
  const shown = items.filter(car =>
    (filters.make === '' || car.make === filters.make) &&
    `${car.make} ${car.model}`.toLowerCase().includes(query)
  )

  if (filters.sort === 'low') shown.sort((a, b) => a.price - b.price)
  if (filters.sort === 'high') shown.sort((a, b) => b.price - a.price)

  const pages = Math.max(1, Math.ceil(shown.length / pageSize))
  const current = Math.min(page, pages)
  const visible = shown.slice((current - 1) * pageSize, current * pageSize)

  function handleFilter(e) {
    dispatch(setFilter({ name: e.target.name, value: e.target.value }))
  }

  return (
    <section>
      <h2>{t('cars')}</h2>
      <label htmlFor="search">{t('search')} </label>
      <input id="search" name="search" value={filters.search} onChange={handleFilter} />

      <label htmlFor="make"> {t('make')} </label>
      <select id="make" name="make" value={filters.make} onChange={handleFilter}>
        <option value="">{t('all')}</option>
        {makes.map(name => <option key={name}>{name}</option>)}
      </select>

      <label htmlFor="sort"> {t('sortByPrice')} </label>
      <select id="sort" name="sort" value={filters.sort} onChange={handleFilter}>
        <option value="">{t('none')}</option>
        <option value="low">{t('lowToHigh')}</option>
        <option value="high">{t('highToLow')}</option>
      </select>

      {shown.length === 0 && <p>{t('noCars')}</p>}
      {visible.map(car => (
        <CarCard key={car.id} car={car} isFav={favs.includes(car.id)} onToggleFav={onToggleFav} />
      ))}

      <p>
        <button disabled={current === 1} onClick={() => dispatch(setPage(current - 1))}>{t('previous')}</button>
        {' '}{current} / {pages}{' '}
        <button disabled={current === pages} onClick={() => dispatch(setPage(current + 1))}>{t('next')}</button>
      </p>
    </section>
  )
}

export default CarList
