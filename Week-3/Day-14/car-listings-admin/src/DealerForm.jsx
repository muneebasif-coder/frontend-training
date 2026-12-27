import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { authApi } from './authApi.js'
import { patchDealer, toDealer } from './dealers.js'
import { useFetch } from './useFetch.js'

const schema = Yup.object({
  name: Yup.string().trim().required('Name is required'),
  email: Yup.string().trim().email('Enter a valid email').required('Email is required'),
  phone: Yup.string().trim().required('Phone is required'),
  city: Yup.string().trim().required('City is required'),
})

function DealerForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: dealer, status } = useFetch(`/users/${id}?select=company,email,phone,address`, toDealer, authApi)

  if (status === 'loading') return <p>Loading dealer...</p>
  if (status === 'error') return <p role="alert">Could not load this dealer.</p>
  if (!dealer) return <p>Dealer not found.</p>
  if (dealer.id !== Number(id)) return <p>Loading dealer...</p>

  async function handleSubmit(values, { setErrors, setStatus }) {
    try {
      await patchDealer(id, schema.cast(values))
      navigate(`/dealers/${id}`)
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors)
      } else {
        setStatus('Could not save. Please try again.')
      }
    }
  }

  return (
    <Formik key={id} initialValues={dealer} validationSchema={schema} onSubmit={handleSubmit}>
      {({ isSubmitting, status: saveError }) => (
        <Form>
          <h2>Edit dealer</h2>

          <label>Name <Field name="name" /></label>
          <ErrorMessage name="name" component="p" />

          <label>Email <Field name="email" /></label>
          <ErrorMessage name="email" component="p" />

          <label>Phone <Field name="phone" /></label>
          <ErrorMessage name="phone" component="p" />

          <label>City <Field name="city" /></label>
          <ErrorMessage name="city" component="p" />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save'}
          </button>
          {saveError && <p role="alert">{saveError}</p>}
        </Form>
      )}
    </Formik>
  )
}

export default DealerForm
