import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

export function toCars(data) {
  return data.cars.slice(0, 20).map(car => ({
    id: car.id,
    make: car.car,
    model: car.car_model,
    year: car.car_model_year,
    price: Number(car.price.slice(1)),
    vin: car.car_vin,
  }))
}


export async function saveCar(car, cars) {
  const taken = cars.some(c => c.vin === car.vin && c.id !== car.id)
  if (taken) {
    throw { response: { status: 422, data: { errors: { vin: ['has already been taken'] } } } }
  }
  return { ...car, id: car.id || cars.length + 1 }
}
