import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'

export async function POST() {
  // 1. Verify session via anon client
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json(
      { data: null, error: { code: 'UNAUTHORIZED', message: 'Non authentifié' } },
      { status: 401 }
    )
  }

  // 2. Admin client — server-side only, uses SUPABASE_SERVICE_ROLE_KEY (never exposed to client)
  const adminSupabase = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // 3. Soft delete: mark deleted_at so RLS immediately blocks access
  const { error: softDeleteError } = await adminSupabase
    .from('users')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', user.id)

  if (softDeleteError) {
    // Log but don't abort — the auth hard-delete will still invalidate all tokens
    console.error('[account/delete] Erreur soft delete:', softDeleteError)
  }

  // 4. Hard delete from Supabase Auth — invalidates all active sessions and tokens
  const { error: deleteAuthError } = await adminSupabase.auth.admin.deleteUser(user.id)

  if (deleteAuthError) {
    console.error('[account/delete] Erreur auth.admin.deleteUser:', deleteAuthError)
    return NextResponse.json(
      {
        data: null,
        error: { code: 'DELETE_FAILED', message: 'La suppression a échoué. Veuillez réessayer.' },
      },
      { status: 500 }
    )
  }

  return NextResponse.json({ data: { deleted: true }, error: null })
}
