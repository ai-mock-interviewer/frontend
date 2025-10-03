// Base URL for API endpoints
export const BASE_URL = '/api'

// API endpoints
export const ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    LOGOUT: '/auth/logout',
  },
  
  // Resume endpoints
  RESUME: {
    UPLOAD: '/resume/upload',
    DELETE: '/resume/:id',
    LIST: '/resume',
  },
  
  // Feedback endpoints
  FEEDBACK: {
    GENERATE: '/feedback/generate/:interviewId',
    LIST: '/feedback',
    GET: '/feedback/:id',
  },
  
  // Interview endpoints
  INTERVIEW: {
    CREATE: '/interview',
    GET: '/interview/:id',
    UPDATE: '/interview/:id',
    DELETE: '/interview/:id',
  },
} as const

// Utility function to format endpoints with parameters
export const formatEndpoint = (endpoint: string, params: Record<string, string | number> = {}): string => {
  let formattedEndpoint = endpoint
  
  Object.entries(params).forEach(([key, value]) => {
    formattedEndpoint = formattedEndpoint.replace(`:${key}`, String(value))
  })
  
  return formattedEndpoint
}

// Helper function to build full URL
export const buildUrl = (endpoint: string, params?: Record<string, string | number>): string => {
  const formattedEndpoint = params ? formatEndpoint(endpoint, params) : endpoint
  return `${BASE_URL}${formattedEndpoint}`
}
