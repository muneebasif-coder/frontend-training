import axios from 'axios'

export const dealersApi = axios.create({
  baseURL: import.meta.env.VITE_DEALERS_API_URL,
})

const saved = {}
const deleted = []

export function toDealer(user) {
  if (deleted.includes(user.id)) return null
  return saved[user.id] || {
    id: user.id,
    name: user.company.name,
    email: user.email,
    phone: user.phone,
    city: user.address.city,
  }
}

export function toDealers(data) {
  return data.users.map(toDealer).filter(dealer => dealer !== null)
}

export async function patchDealer(id, dealer) {
  // DummyJSON never returns a 422, so this pretends to be Rails rejecting a used email
  if (dealer.email === 'taken@example.com') {
    throw { response: { status: 422, data: { errors: { email: ['has already been taken'] } } } }
  }

  const res = await dealersApi.patch(`/users/${id}`, {
    email: dealer.email,
    phone: dealer.phone,
    company: { name: dealer.name },
    address: { city: dealer.city },
  })

  saved[id] = {
    id: res.data.id,
    name: res.data.company.name,
    email: res.data.email,
    phone: res.data.phone,
    city: res.data.address.city,
  }
}

export async function deleteDealer(id) {
  await dealersApi.delete(`/users/${id}`)
  deleted.push(Number(id))
}
