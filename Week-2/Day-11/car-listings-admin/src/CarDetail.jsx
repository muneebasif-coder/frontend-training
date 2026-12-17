import { Link, useParams } from 'react-router-dom'
import { useApp } from './AppContext.jsx'

function CarDetail({ cars }) {
  const { id } = useParams()
  const { user } = useApp()
  const car = cars.find(c => c.id === Number(id))

  if (!car) return <p>Car not found.</p>

  return (
    <section>
      <h2>{car.make} {car.model}</h2>
      <p>Year: {car.year}</p>
      <p>Price: ${car.price}</p>
      <p>VIN: {car.vin}</p>
      {user.role === 'admin' && <Link to={`/cars/${car.id}/edit`}>Edit</Link>}
    </section>
  )
}

export default CarDetail
