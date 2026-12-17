import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api/'

const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const accessToken = sessionStorage.getItem('access')

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('accounts/login/') &&
      !originalRequest.url?.includes('accounts/refresh/')
    ) {
      originalRequest._retry = true

      const refreshToken = sessionStorage.getItem('refresh')

      if (!refreshToken) {
        sessionStorage.clear()
        window.location.href = '/login'
        return Promise.reject(error)
      }

      try {
        const response = await axios.post(
          `${API_URL}accounts/refresh/`,
          { refresh: refreshToken }
        )

        const newAccessToken = response.data.access

        sessionStorage.setItem('access', newAccessToken)

        if (response.data.refresh) {
          sessionStorage.setItem('refresh', response.data.refresh)
        }

        originalRequest.headers = originalRequest.headers || {}
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return api(originalRequest)

      } catch (refreshError) {
        sessionStorage.clear()
        window.location.href = '/login'

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api
