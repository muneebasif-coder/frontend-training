import CarList from './CarList.jsx'
import { cars } from './cars.js'

function App() {
  return (
    <main>
      <h1>Car Listings Admin</h1>
      <CarList cars={cars} />
    </main>
  )
}

export default App
