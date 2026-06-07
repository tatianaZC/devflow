import { http, HttpResponse } from 'msw'
import { type LoginCredentials } from '../types/auth.types'

const MOCK_USER = {
  id: 'u-1',
  name: 'Tatiana Zapata',
  email: 'tatiana@devflow.com',
  avatarUrl: undefined,
}

const MOCK_TOKEN = 'mock-jwt-token-devflow'

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const { email, password } = await request.json() as LoginCredentials

    if (email === 'tatiana@devflow.com' && password === 'password123') {
      return HttpResponse.json({
        token: MOCK_TOKEN,
        user: MOCK_USER,
      })
    }

    return HttpResponse.json(
      { message: 'Invalid email or password' },
      { status: 401 }
    )
  }),

  http.post('/api/auth/logout', () => {
    return HttpResponse.json({ success: true })
  }),

  http.get('/api/auth/me', ({ request }) => {
    const auth = request.headers.get('Authorization')

    if (auth === `Bearer ${MOCK_TOKEN}`) {
      return HttpResponse.json(MOCK_USER)
    }

    return HttpResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }),
]
