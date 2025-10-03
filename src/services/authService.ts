import { ENDPOINTS, buildUrl } from '../constants/api'

interface User {
  id: string
  email: string
  name: string
}

interface LoginRequest {
  email: string
  password: string
}

interface SignupRequest {
  email: string
  password: string
  name: string
}

class AuthService {

  async login(credentials: LoginRequest): Promise<User> {
    const response = await fetch(buildUrl(ENDPOINTS.AUTH.LOGIN), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    })

    if (!response.ok) {
      throw new Error('Login failed')
    }

    return response.json()
  }

  async signup(userData: SignupRequest): Promise<User> {
    const response = await fetch(buildUrl(ENDPOINTS.AUTH.SIGNUP), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    })

    if (!response.ok) {
      throw new Error('Signup failed')
    }

    return response.json()
  }

  async logout(): Promise<void> {
    const response = await fetch(buildUrl(ENDPOINTS.AUTH.LOGOUT), {
      method: 'POST'
    })

    if (!response.ok) {
      throw new Error('Logout failed')
    }
  }
}

export const authService = new AuthService()
export type { User, LoginRequest, SignupRequest }
