import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { authApi } from './authApi.js'
import DealerForm from './DealerForm.jsx'

vi.mock('./authApi.js')

test('a 422 from the server shows under the email field', async () => {
  authApi.get.mockResolvedValue({
    data: { id: 3, company: { name: 'New Motors' }, email: 'old@motors.com', phone: '123', address: { city: 'Lahore' } },
  })
  authApi.patch.mockRejectedValue({
    response: { status: 422, data: { errors: { email: ['has already been taken'] } } },
  })

  render(
    <MemoryRouter initialEntries={['/dealers/3/edit']}>
      <Routes>
        <Route path="/dealers/:id/edit" element={<DealerForm />} />
      </Routes>
    </MemoryRouter>,
  )

  const email = await screen.findByLabelText('Email')
  await userEvent.clear(email)
  await userEvent.type(email, 'used@motors.com')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))

  expect(await screen.findByText('has already been taken')).toBeInTheDocument()
})
