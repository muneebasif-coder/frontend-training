import { Link } from 'react-router-dom'

function CarCard({ car, isFav, onToggleFav }) {
  return (
    <article>
      <h3><Link to={`/cars/${car.id}`}>{car.make} {car.model}</Link></h3>
      <p>{car.year}, ${car.price}</p>
      <button onClick={() => onToggleFav(car.id)}>
        {isFav ? 'Remove from favourites' : 'Add to favourites'}
      </button>
    </article>
  )
}

export default CarCard
