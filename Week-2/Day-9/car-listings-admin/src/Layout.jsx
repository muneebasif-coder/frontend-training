import { Link, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <main>
      <h1>Car Listings Admin</h1>
      <nav>
        <Link to="/cars">All cars</Link> | <Link to="/cars/new">Add car</Link>
      </nav>
      <Outlet />
    </main>
  )
}

export default Layout
