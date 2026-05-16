import { createClient } from '@/lib/supabase/server'
import TriggerSelector from '@/components/situation/TriggerSelector'

export default async function TriggerPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: children } = await supabase
    .from('children')
    .select('first_name')
    .eq('user_id', user!.id)
    .limit(1)

  const firstName =
    (children as Array<{ first_name: string }> | null)?.[0]?.first_name ?? ''

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="mx-auto max-w-sm">
        <TriggerSelector firstName={firstName} />
      </div>
    </main>
  )
}
