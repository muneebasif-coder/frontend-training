import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Route, Routes } from 'react-router-dom'
import CarDetail from './CarDetail.jsx'
import CarForm from './CarForm.jsx'
import CarList from './CarList.jsx'
import { carSaved, fetchCars } from './carsSlice.js'
import CarsTablePage from './CarsTablePage.jsx'
import DealerDetail from './DealerDetail.jsx'
import DealerForm from './DealerForm.jsx'
import DealerList from './DealerList.jsx'
import InspectionsPage from './InspectionsPage.jsx'
import Layout from './Layout.jsx'
import Login from './Login.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

function App() {
  const { items: cars, status } = useSelector(state => state.cars)
  const dispatch = useDispatch()
  const [favs, setFavs] = useState([])

  useEffect(() => {
    dispatch(fetchCars())
  }, [dispatch])

  function handleSaved(car) {
    dispatch(carSaved(car))
  }

  function toggleFav(id) {
    setFavs(favs.includes(id) ? favs.filter(favId => favId !== id) : [...favs, id])
  }

  function carsPage(page) {
    if (status === 'idle' || status === 'loading') return <p>Loading cars...</p>
    if (status === 'error') return <p role="alert">Could not load cars. Please try again later.</p>
    return page
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/cars" element={carsPage(<CarList favs={favs} onToggleFav={toggleFav} />)} />
          <Route path="/cars/new" element={carsPage(<CarForm cars={cars} onSaved={handleSaved} />)} />
          <Route path="/cars/:id" element={carsPage(<CarDetail cars={cars} />)} />
          <Route path="/cars/:id/edit" element={carsPage(<CarForm cars={cars} onSaved={handleSaved} />)} />
          <Route path="/cars/table" element={<CarsTablePage />} />
          <Route path="/inspections" element={<InspectionsPage />} />
          <Route path="/dealers" element={<DealerList />} />
          <Route path="/dealers/:id" element={<DealerDetail />} />
          <Route path="/dealers/:id/edit" element={<DealerForm />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/cars" replace />} />
    </Routes>
  )
}

export default App
