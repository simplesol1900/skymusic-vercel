export const dynamic = 'force-dynamic'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { setupStaff } from '../actions'

export default async function StaffSetupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const payload = await getPayloadClient()
  const { totalDocs } = await payload.count({ collection: 'staff-users', overrideAccess: true })
  if (totalDocs > 0) redirect('/staff/login')
  const { error } = await searchParams

  return (
    <main className="staff-shell">
      <form className="staff-card" action={setupStaff}>
        <span>One-time setup</span>
        <h1>Create staff account</h1>
        <p>This page closes permanently after the first account is created.</p>
        {error && <div className="staff-message staff-message--error">{error}</div>}
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Username
          <input name="username" autoComplete="username" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            minLength={12}
            autoComplete="new-password"
            required
          />
        </label>
        <button type="submit">Create secure account</button>
      </form>
    </main>
  )
}
