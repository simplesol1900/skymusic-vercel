'use client'

import { useActionState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import type { DeleteActionState } from './actions'

type DeleteAction = (
  state: DeleteActionState,
  formData: FormData,
) => Promise<DeleteActionState>

const initialState: DeleteActionState = {
  status: 'idle',
  message: '',
}

export function DeleteContentButton({
  action,
  id,
  label,
}: {
  action: DeleteAction
  id: string
  label: string
}) {
  const router = useRouter()
  const [state, formAction, pending] = useActionState(action, initialState)

  useEffect(() => {
    if (state.status === 'success') router.refresh()
  }, [router, state.status])

  return (
    <form
      action={formAction}
      className="mt-3"
      onSubmit={(event) => {
        if (!window.confirm(`Permanently delete “${label}”? This cannot be undone.`)) {
          event.preventDefault()
        }
      }}
    >
      <input name="id" type="hidden" value={id} />
      <button
        className="border border-red-400/40 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-red-300 transition-colors hover:border-red-300 hover:text-red-200 disabled:cursor-wait disabled:opacity-50"
        disabled={pending}
        type="submit"
      >
        {pending ? 'Deleting…' : 'Delete'}
      </button>
      {state.status === 'error' && (
        <p aria-live="polite" className="mt-2 text-xs leading-5 text-red-300">
          {state.message}
        </p>
      )}
    </form>
  )
}
