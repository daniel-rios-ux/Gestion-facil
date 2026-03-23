const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const apiCall = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })
  
  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`)
  }
  
  return response.json()
}

export const get = (endpoint) => apiCall(endpoint)
export const post = (endpoint, data) => apiCall(endpoint, { method: 'POST', body: JSON.stringify(data) })
export const put = (endpoint, data) => apiCall(endpoint, { method: 'PUT', body: JSON.stringify(data) })
export const del = (endpoint) => apiCall(endpoint, { method: 'DELETE' })
