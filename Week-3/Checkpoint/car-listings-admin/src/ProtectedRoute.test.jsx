import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from './AppContext.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

test('without a user it goes to the login page', () => {
  render(
    <AppProvider>
      <MemoryRouter initialEntries={['/cars']}>
        <Routes>
          <Route path="/login" element={<p>Login page</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/cars" element={<p>Cars page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AppProvider>,
  )

  expect(screen.getByText('Login page')).toBeInTheDocument()
  expect(screen.queryByText('Cars page')).not.toBeInTheDocument()
})
