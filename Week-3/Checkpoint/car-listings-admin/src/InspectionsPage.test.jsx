import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from './AppContext.jsx'
import { authApi } from './authApi.js'
import InspectionsPage from './InspectionsPage.jsx'
import { store } from './store.js'

vi.mock('./authApi.js')

const emily = { id: 1, firstName: 'Emily', age: 29, role: 'admin' }
const olivia = { id: 6, firstName: 'Olivia', age: 23, role: 'moderator' }

function renderPage(role) {
  localStorage.setItem('user', JSON.stringify({ name: 'Test', role }))
  authApi.get.mockImplementation(async (url, { params }) => {
    const users = params.value === 'moderator' ? [olivia] : [emily, olivia]
    return { data: { users, total: users.length } }
  })

  render(
    <Provider store={store}>
      <AppProvider>
        <MemoryRouter>
          <InspectionsPage />
        </MemoryRouter>
      </AppProvider>
    </Provider>,
  )
}

test('typing a status shows only that status', async () => {
  renderPage('admin')
  expect(await screen.findByRole('cell', { name: 'Emily' })).toBeInTheDocument()

  await userEvent.type(screen.getByRole('textbox', { name: 'Status' }), 'moderator')

  await waitFor(() => expect(screen.queryByRole('cell', { name: 'Emily' })).not.toBeInTheDocument())
  expect(screen.getByRole('cell', { name: 'Olivia' })).toBeInTheDocument()
})

test('Export is hidden without permission', async () => {
  renderPage('moderator')

  expect(await screen.findByRole('cell', { name: 'Emily' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Export' })).not.toBeInTheDocument()
})
