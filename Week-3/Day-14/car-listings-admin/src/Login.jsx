import { Field, Form, Formik } from 'formik'
import { Navigate } from 'react-router-dom'
import { useApp } from './AppContext.jsx'

function Login() {
  const { user, login } = useApp()

  if (user) return <Navigate to="/cars" replace />

  async function handleSubmit(values, { setStatus }) {
    try {
      await login(values.username, values.password)
    } catch (err) {
      setStatus(err.response?.status === 400 ? 'Wrong username or password' : 'Could not log in. Please try again.')
    }
  }

  return (
    <Formik initialValues={{ username: '', password: '' }} onSubmit={handleSubmit}>
      {({ isSubmitting, status: error }) => (
        <Form>
          <h1>Log in</h1>
          <label>Username <Field name="username" required /></label>{' '}
          <label>Password <Field name="password" type="password" required /></label>{' '}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Log in'}
          </button>
          {error && <p role="alert">{error}</p>}
        </Form>
      )}
    </Formik>
  )
}

export default Login
