import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from './AppContext.jsx'
import CarCard from './CarCard.jsx'

test('clicking the button adds the car to favourites', async () => {
  const car = { id: 5, make: 'Toyota', model: 'Corolla', year: 2020, price: 18500 }
  const onToggleFav = vi.fn()

  render(
    <AppProvider>
      <MemoryRouter>
        <CarCard car={car} isFav={false} onToggleFav={onToggleFav} />
      </MemoryRouter>
    </AppProvider>,
  )

  await userEvent.click(screen.getByRole('button', { name: 'Add to favourites' }))

  expect(onToggleFav).toHaveBeenCalledWith(5)
})
