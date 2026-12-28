import { Link, Outlet } from 'react-router-dom'
import { useApp } from './AppContext.jsx'

function Layout() {
  const { user, logout, lang, setLang, t } = useApp()

  return (
    <main>
      <h1>{t('title')}</h1>
      <p>{t('signedInAs')} {user.name}</p>
      <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
        {lang === 'en' ? 'العربية' : 'English'}
      </button>{' '}
      <button onClick={logout}>{t('logout')}</button>
      <nav>
        <Link to="/cars">{t('allCars')}</Link> | <Link to="/cars/new">{t('addCar')}</Link> | <Link to="/dealers">{t('dealers')}</Link> | <Link to="/cars/table">{t('bigTable')}</Link> | <Link to="/inspections">{t('inspections')}</Link>
      </nav>
      <Outlet />
    </main>
  )
}

export default Layout
