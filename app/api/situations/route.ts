import { NextResponse } from 'next/server'

// TODO: implémenter GET /api/situations — liste des situations (BLOC 3)
export async function GET() {
  return NextResponse.json({ data: null, error: { code: 'NOT_IMPLEMENTED', message: 'À implémenter' } }, { status: 501 })
}

// TODO: implémenter POST /api/situations — création d'une situation (BLOC 4)
export async function POST() {
  return NextResponse.json({ data: null, error: { code: 'NOT_IMPLEMENTED', message: 'À implémenter' } }, { status: 501 })
}
