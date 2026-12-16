import { useState } from 'react'
import AddCarForm from './AddCarForm.jsx'
import CarList from './CarList.jsx'
import { cars as startCars } from './cars.js'

function App() {
  const [cars, setCars] = useState(startCars)

  function addCar(car) {
    setCars([...cars, { ...car, id: cars.length + 1 }])
  }

  return (
    <main>
      <h1>Car Listings Admin</h1>
      <AddCarForm onAdd={addCar} />
      <CarList cars={cars} />
    </main>
  )
}

export default App
