export const dynamic = 'force-dynamic'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import { loginStaff } from '../actions'

export default async function StaffLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  if (await staffAuth.currentUser()) redirect('/staff')
  const { error } = await searchParams

  return (
    <main className="staff-shell">
      <form className="staff-card" action={loginStaff}>
        <span>Sky Music staff</span>
        <h1>Content login</h1>
        <p>Sign in to upload gallery images and publish blog stories.</p>
        {error && <div className="staff-message staff-message--error">{error}</div>}
        <label>
          Username
          <input name="username" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button type="submit">Sign in</button>
        <Link href="/">Return to website</Link>
      </form>
    </main>
  )
}
