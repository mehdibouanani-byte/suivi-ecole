// Types applicatifs — à compléter au fil des BLOCs

export type SchoolGrade = 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2'

export type TriggerType =
  | 'bulletin'
  | 'teacher_remark'
  | 'observed_difficulty'
  | 'meeting_prep'
  | 'other'

export type ActionStatus = 'todo' | 'in_progress' | 'done' | 'skipped'

export interface Child {
  id: string
  userId: string
  firstName: string
  schoolGrade: SchoolGrade
  contextNotes?: string
  createdAt: string
  updatedAt: string
}

export interface SchoolSituation {
  id: string
  childId: string
  triggerType: TriggerType
  description: string
  lumiResponse?: string
  createdAt: string
}

export interface ActionPlan {
  id: string
  situationId: string
  title: string
  description: string
  estimatedDuration: string
  status: ActionStatus
  createdAt: string
}
