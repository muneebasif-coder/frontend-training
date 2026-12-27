import { useMemo, useState } from 'react'
import CarsTable from './CarsTable.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import { seedCars } from './seedCars.js'
import { useDebounce } from './useDebounce.js'

function CarsTablePage() {
  const [search, setSearch] = useState('')
  const [virtual, setVirtual] = useState(true)
  const query = useDebounce(search, 300).toLowerCase()

  const cars = useMemo(
    () => seedCars.filter(car => `${car.make} ${car.model}`.toLowerCase().includes(query)),
    [query],
  )

  return (
    <section>
      <h2>{cars.length} cars</h2>
      <label>Search <input value={search} onChange={e => setSearch(e.target.value)} /></label>{' '}
      <label>
        <input type="checkbox" checked={virtual} onChange={e => setVirtual(e.target.checked)} /> Virtual scrolling
      </label>
      <ErrorBoundary>
        <CarsTable cars={cars} virtual={virtual} />
      </ErrorBoundary>
    </section>
  )
}

export default CarsTablePage
