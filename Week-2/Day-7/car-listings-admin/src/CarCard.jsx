function CarCard({ car, isFav, onToggleFav }) {
  return (
    <article>
      <h3>{car.make} {car.model}</h3>
      <p>{car.year}, ${car.price}</p>
      <button onClick={() => onToggleFav(car.id)}>
        {isFav ? 'Remove from favourites' : 'Add to favourites'}
      </button>
    </article>
  )
}

export default CarCard
