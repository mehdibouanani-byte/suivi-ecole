import { createClient } from '@/lib/supabase/server'
import SituationForm from '@/components/situation/SituationForm'
import type { TriggerType } from '@/types/app'

const VALID_TRIGGERS: TriggerType[] = [
  'bulletin',
  'teacher_remark',
  'observed_difficulty',
  'meeting_prep',
  'other',
]

export default async function DescribePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { trigger } = await searchParams
  const triggerType: TriggerType = VALID_TRIGGERS.includes(trigger as TriggerType)
    ? (trigger as TriggerType)
    : 'other'

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: children } = await supabase
    .from('children')
    .select('id')
    .eq('user_id', user!.id)
    .limit(1)

  const childId = (children as Array<{ id: string }> | null)?.[0]?.id ?? ''

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="mx-auto max-w-sm">
        <SituationForm triggerType={triggerType} childId={childId} />
      </div>
    </main>
  )
}
