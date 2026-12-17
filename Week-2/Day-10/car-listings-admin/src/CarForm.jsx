import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { saveCar } from './api.js'

const emptyCar = { make: '', model: '', year: '', price: '', vin: '' }

const schema = Yup.object({
  make: Yup.string().trim().required('Make is required'),
  model: Yup.string().trim().required('Model is required'),
  year: Yup.number().required('Year is required').min(1950, 'Year is too old').max(new Date().getFullYear(), 'Year is in the future'),
  price: Yup.number().required('Price is required').positive('Price must be more than 0'),
  vin: Yup.string().trim().required('VIN is required'),
})

function CarForm({ cars, onSaved }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const car = id ? cars.find(c => c.id === Number(id)) : emptyCar

  if (!car) return <p>Car not found.</p>

  async function handleSubmit(values, { setErrors }) {
    try {
      const saved = await saveCar(schema.cast(values), cars)
      onSaved(saved)
      navigate(`/cars/${saved.id}`)
    } catch (err) {
      setErrors(err.response.data.errors)
    }
  }

  return (
    <Formik key={id} initialValues={car} validationSchema={schema} onSubmit={handleSubmit}>
      <Form>
        <h2>{id ? 'Edit car' : 'Add car'}</h2>

        <label>Make <Field name="make" /></label>
        <ErrorMessage name="make" component="p" />

        <label>Model <Field name="model" /></label>
        <ErrorMessage name="model" component="p" />

        <label>Year <Field name="year" type="number" /></label>
        <ErrorMessage name="year" component="p" />

        <label>Price <Field name="price" type="number" step="any" /></label>
        <ErrorMessage name="price" component="p" />

        <label>VIN <Field name="vin" /></label>
        <ErrorMessage name="vin" component="p" />

        <button type="submit">Save</button>
      </Form>
    </Formik>
  )
}

export default CarForm
