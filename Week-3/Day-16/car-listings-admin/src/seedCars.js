const makes = ['Toyota', 'Honda', 'Suzuki', 'Kia', 'Hyundai']
const models = ['Corolla', 'Civic', 'Swift', 'Sportage', 'Tucson']

export const seedCars = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  make: makes[i % 5],
  model: models[i % 5],
  year: 2010 + (i % 15),
  price: 5000 + i * 5,
}))
