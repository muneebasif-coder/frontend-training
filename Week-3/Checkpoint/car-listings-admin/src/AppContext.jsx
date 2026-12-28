import { createContext, useContext, useEffect, useState } from 'react'
import { signIn, signOut } from './authApi.js'

const AppContext = createContext(null)

const words = {
  en: {
    title: 'Car Listings Admin',
    signedInAs: 'Signed in as',
    allCars: 'All cars',
    addCar: 'Add car',
    dealers: 'Dealers',
    logout: 'Log out',
    bigTable: 'Big table',
    inspections: 'Inspections',
    cars: 'Cars',
    search: 'Search',
    make: 'Make',
    all: 'All',
    sortByPrice: 'Sort by price',
    none: 'None',
    lowToHigh: 'Low to high',
    highToLow: 'High to low',
    noCars: 'No cars found.',
    previous: 'Previous',
    next: 'Next',
    addFav: 'Add to favourites',
    removeFav: 'Remove from favourites',
  },
  ar: {
    title: 'إدارة إعلانات السيارات',
    signedInAs: 'مسجل الدخول باسم',
    allCars: 'كل السيارات',
    addCar: 'إضافة سيارة',
    dealers: 'الوكلاء',
    logout: 'تسجيل الخروج',
    bigTable: 'الجدول الكبير',
    inspections: 'الفحوصات',
    cars: 'السيارات',
    search: 'بحث',
    make: 'الماركة',
    all: 'الكل',
    sortByPrice: 'ترتيب حسب السعر',
    none: 'بدون',
    lowToHigh: 'من الأقل إلى الأعلى',
    highToLow: 'من الأعلى إلى الأقل',
    noCars: 'لا توجد سيارات.',
    previous: 'السابق',
    next: 'التالي',
    addFav: 'إضافة إلى المفضلة',
    removeFav: 'إزالة من المفضلة',
  },
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState('en')
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  async function login(username, password) {
    setUser(await signIn(username, password))
  }

  function logout() {
    signOut()
    setUser(null)
  }

  function t(key) {
    return words[lang][key]
  }

  return (
    <AppContext value={{ user, login, logout, lang, setLang, t }}>
      {children}
    </AppContext>
  )
}

export function useApp() {
  return useContext(AppContext)
}
