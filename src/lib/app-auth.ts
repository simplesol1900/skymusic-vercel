import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'

const SESSION_COOKIE = 'app-session'
const STAFF_COLLECTION = 'staff-users' as const

export function createAppAuth() {
  return {
    async currentUser() {
      const token = (await cookies()).get(SESSION_COOKIE)?.value
      if (!token) return null

      const payload = await getPayloadClient()
      const authHeaders = new Headers({ Authorization: `JWT ${token}` })
      const { user } = await payload.auth({ headers: authHeaders })
      if (!user || user.collection !== STAFF_COLLECTION) return null
      return user
    },
    async login(username: string, password: string) {
      const payload = await getPayloadClient()
      const result = await payload.login({
        collection: STAFF_COLLECTION,
        data: { username, password },
      })
      if (!result.token) throw new Error('Login failed')

      ;(await cookies()).set(SESSION_COOKIE, result.token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 8,
      })
      return result.user
    },
    async logout() {
      ;(await cookies()).delete(SESSION_COOKIE)
    },
  }
}

export const staffAuth = createAppAuth()
