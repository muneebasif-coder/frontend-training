import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { api } from './api.js'
import CarDetail from './CarDetail.jsx'
import CarForm from './CarForm.jsx'
import CarList from './CarList.jsx'
import Layout from './Layout.jsx'

function App() {
  const [cars, setCars] = useState([])
  const [favs, setFavs] = useState([])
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
          vin: car.car_vin,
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

  function handleSaved(car) {
    const exists = cars.some(c => c.id === car.id)
    setCars(exists ? cars.map(c => (c.id === car.id ? car : c)) : [...cars, car])
  }

  function toggleFav(id) {
    setFavs(favs.includes(id) ? favs.filter(favId => favId !== id) : [...favs, id])
  }

  if (status === 'loading') return <p>Loading cars...</p>
  if (status === 'error') return <p role="alert">Could not load cars. Please try again later.</p>

  return (
    <Routes>
      <Route path="/cars" element={<Layout />}>
        <Route index element={<CarList cars={cars} favs={favs} onToggleFav={toggleFav} />} />
        <Route path="new" element={<CarForm cars={cars} onSaved={handleSaved} />} />
        <Route path=":id" element={<CarDetail cars={cars} />} />
        <Route path=":id/edit" element={<CarForm cars={cars} onSaved={handleSaved} />} />
      </Route>
      <Route path="*" element={<Navigate to="/cars" replace />} />
    </Routes>
  )
}

export default App
