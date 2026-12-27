import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from './AppContext.jsx'
import { authApi } from './authApi.js'
import { deleteDealer, toDealer } from './dealers.js'
import { useFetch } from './useFetch.js'

function DealerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: dealer, status } = useFetch(`/users/${id}?select=company,email,phone,address`, toDealer, authApi)
  const { user } = useApp()
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  if (status === 'loading') return <p>Loading dealer...</p>
  if (status === 'error') return <p role="alert">Could not load this dealer.</p>
  if (!dealer) return <p>Dealer not found.</p>
  if (dealer.id !== Number(id)) return <p>Loading dealer...</p>

  async function handleDelete() {
    if (!window.confirm(`Delete ${dealer.name}?`)) return

    setDeleting(true)
    setDeleteError('')
    try {
      await deleteDealer(id)
      navigate('/dealers')
    } catch {
      setDeleteError('Could not delete. Please try again.')
      setDeleting(false)
    }
  }

  return (
    <section>
      <h2>{dealer.name}</h2>
      <p>Email: {dealer.email}</p>
      <p>Phone: {dealer.phone}</p>
      <p>City: {dealer.city}</p>
      <Link to={`/dealers/${dealer.id}/edit`}>Edit</Link>{' '}
      {user.role === 'admin' && (
        <button onClick={handleDelete} disabled={deleting}>
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      )}
      {deleteError && <p role="alert">{deleteError}</p>}
    </section>
  )
}

export default DealerDetail
