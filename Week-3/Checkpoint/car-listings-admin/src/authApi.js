import axios from 'axios'

const baseURL = 'https://dummyjson.com/auth'

export const authApi = axios.create({ baseURL })

function saveTokens({ accessToken, refreshToken }) {
  localStorage.setItem('accessToken', accessToken)
  localStorage.setItem('refreshToken', refreshToken)
}

export async function signIn(username, password) {
  const res = await axios.post(`${baseURL}/login`, { username, password })
  saveTokens(res.data)

  const me = await authApi.get('/me')
  const user = { name: me.data.firstName, role: me.data.role }
  localStorage.setItem('user', JSON.stringify(user))
  return user
}

export function signOut() {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
  localStorage.removeItem('user')
}

let refreshing = null

async function refreshTokens() {
  const refreshToken = localStorage.getItem('refreshToken')
  const res = await axios.post(`${baseURL}/refresh`, { refreshToken })
  saveTokens(res.data)
}

authApi.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${localStorage.getItem('accessToken')}`
  return config
})

authApi.interceptors.response.use(
  res => res,
  async error => {
    const request = error.config
    if (error.response?.status !== 401 || request.retried) throw error

    request.retried = true
    try {
      refreshing ??= refreshTokens().finally(() => {
        refreshing = null
      })
      await refreshing
    } catch {
      signOut()
      window.location.assign('/login')
      throw error
    }
    return authApi(request)
  },
)
