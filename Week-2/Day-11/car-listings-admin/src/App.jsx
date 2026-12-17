import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { toCars } from './api.js'
import CarDetail from './CarDetail.jsx'
import CarForm from './CarForm.jsx'
import CarList from './CarList.jsx'
import DealerDetail from './DealerDetail.jsx'
import DealerForm from './DealerForm.jsx'
import DealerList from './DealerList.jsx'
import Layout from './Layout.jsx'
import { useFetch } from './useFetch.js'

function App() {
  const { data: cars, setData: setCars, status } = useFetch('/cars/', toCars)
  const [favs, setFavs] = useState([])

  function handleSaved(car) {
    const exists = cars.some(c => c.id === car.id)
    setCars(exists ? cars.map(c => (c.id === car.id ? car : c)) : [...cars, car])
  }

  function toggleFav(id) {
    setFavs(favs.includes(id) ? favs.filter(favId => favId !== id) : [...favs, id])
  }

  function carsPage(page) {
    if (status === 'loading') return <p>Loading cars...</p>
    if (status === 'error') return <p role="alert">Could not load cars. Please try again later.</p>
    return page
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/cars" element={carsPage(<CarList cars={cars} favs={favs} onToggleFav={toggleFav} />)} />
        <Route path="/cars/new" element={carsPage(<CarForm cars={cars} onSaved={handleSaved} />)} />
        <Route path="/cars/:id" element={carsPage(<CarDetail cars={cars} />)} />
        <Route path="/cars/:id/edit" element={carsPage(<CarForm cars={cars} onSaved={handleSaved} />)} />
        <Route path="/dealers" element={<DealerList />} />
        <Route path="/dealers/:id" element={<DealerDetail />} />
        <Route path="/dealers/:id/edit" element={<DealerForm />} />
      </Route>
      <Route path="*" element={<Navigate to="/cars" replace />} />
    </Routes>
  )
}

export default App
