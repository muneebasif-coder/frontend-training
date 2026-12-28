import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from './AppContext.jsx'
import { signIn } from './authApi.js'
import Login from './Login.jsx'

vi.mock('./authApi.js')

test('a wrong password shows an error', async () => {
  signIn.mockRejectedValue({ response: { status: 400 } })

  render(
    <AppProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AppProvider>,
  )

  await userEvent.type(screen.getByLabelText('Username'), 'emilys')
  await userEvent.type(screen.getByLabelText('Password'), 'wrong')
  await userEvent.click(screen.getByRole('button', { name: 'Log in' }))

  expect(await screen.findByText('Wrong username or password')).toBeInTheDocument()
})
