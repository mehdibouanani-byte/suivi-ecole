const FORBIDDEN_TERMS = [
  'dyslexie',
  'TDAH',
  'autisme',
  'spectre',
  'pathologie',
  'diagnostic',
  'retard mental',
  'anormal',
]

export function moderateResponse(text: string): { safe: boolean; term?: string } {
  const lower = text.toLowerCase()
  for (const term of FORBIDDEN_TERMS) {
    if (lower.includes(term.toLowerCase())) {
      return { safe: false, term }
    }
  }
  return { safe: true }
}
