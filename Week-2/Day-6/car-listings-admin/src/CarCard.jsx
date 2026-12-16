function CarCard({ car }) {
  console.log('CarCard', car.model)

  return (
    <article>
      <h2>{car.make} {car.model}</h2>
      <p>{car.year}, ${car.price}</p>
    </article>
  )
}

export default CarCard
