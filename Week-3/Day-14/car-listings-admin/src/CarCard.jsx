import { Link } from 'react-router-dom'
import { useApp } from './AppContext.jsx'

function CarCard({ car, isFav, onToggleFav }) {
  const { t } = useApp()

  return (
    <article>
      <h3><Link to={`/cars/${car.id}`}>{car.make} {car.model}</Link></h3>
      <p>{car.year}, ${car.price}</p>
      <button onClick={() => onToggleFav(car.id)}>
        {isFav ? t('removeFav') : t('addFav')}
      </button>
    </article>
  )
}

export default CarCard
