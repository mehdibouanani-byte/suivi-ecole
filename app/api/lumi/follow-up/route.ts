import { NextResponse } from 'next/server'

// TODO: implémenter POST /api/lumi/follow-up — question de suivi (BLOC 5)
export async function POST() {
  return NextResponse.json({ data: null, error: { code: 'NOT_IMPLEMENTED', message: 'À implémenter' } }, { status: 501 })
}
