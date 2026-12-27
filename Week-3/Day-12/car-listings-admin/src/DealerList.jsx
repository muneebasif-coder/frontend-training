import { Link } from 'react-router-dom'
import { dealersApi, toDealers } from './dealers.js'
import { useFetch } from './useFetch.js'

function DealerList() {
  const { data: dealers, status } = useFetch('/users?limit=10&select=company,email,phone,address', toDealers, dealersApi)

  if (status === 'loading') return <p>Loading dealers...</p>
  if (status === 'error') return <p role="alert">Could not load dealers. Please try again later.</p>
  if (dealers.length === 0) return <p>No dealers yet.</p>

  return (
    <section>
      <h2>Dealers</h2>
      <ul>
        {dealers.map(dealer => (
          <li key={dealer.id}>
            <Link to={`/dealers/${dealer.id}`}>{dealer.name}</Link> ({dealer.city})
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DealerList
