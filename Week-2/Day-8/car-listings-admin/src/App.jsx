import { useEffect, useState } from 'react'
import { api } from './api.js'
import AddCarForm from './AddCarForm.jsx'
import CarList from './CarList.jsx'

function App() {
  const [cars, setCars] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadCars() {
      try {
        const res = await api.get('/cars/', { signal: controller.signal })
        const list = res.data.cars.slice(0, 20).map(car => ({
          id: car.id,
          make: car.car,
          model: car.car_model,
          year: car.car_model_year,
          price: Number(car.price.slice(1)),
        }))
        setCars(list)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadCars()
    return () => controller.abort()
  }, [])

  function addCar(car) {
    setCars([...cars, { ...car, id: cars.length + 1 }])
  }

  if (status === 'loading') return <p>Loading cars...</p>
  if (status === 'error') return <p role="alert">Could not load cars. Please try again later.</p>

  return (
    <main>
      <h1>Car Listings Admin</h1>
      <AddCarForm onAdd={addCar} />
      {cars.length === 0 ? <p>No cars yet.</p> : <CarList cars={cars} />}
    </main>
  )
}

export default App
