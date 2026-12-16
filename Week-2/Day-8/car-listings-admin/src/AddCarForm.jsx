import { useState } from 'react'

const emptyForm = { make: '', model: '', year: '', price: '' }

function AddCarForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const make = form.make.trim()
    const model = form.model.trim()
    const year = Number(form.year)
    const price = Number(form.price)

    if (!make || !model) {
      setError('Make and model are required')
      return
    }
    if (year < 1990 || year > new Date().getFullYear()) {
      setError('Enter a year from 1990 to now')
      return
    }
    if (price <= 0) {
      setError('Price must be more than 0')
      return
    }

    onAdd({ make, model, year, price })
    setForm(emptyForm)
    setError('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add car</h2>
      <label>Make <input name="make" value={form.make} onChange={handleChange} /></label>
      <label>Model <input name="model" value={form.model} onChange={handleChange} /></label>
      <label>Year <input type="number" name="year" value={form.year} onChange={handleChange} /></label>
      <label>Price <input type="number" name="price" value={form.price} onChange={handleChange} /></label>
      <button>Add</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}

export default AddCarForm
