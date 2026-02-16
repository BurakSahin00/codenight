import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { userId: string } }) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('from') || new Date().toISOString().slice(0, 10);
  const { userId } = params;

  return NextResponse.json([
    {
      ledger_id: 'ledger1',
      user_id: userId,
      points_delta: 100,
      source: 'challenge',
      source_ref: 'challenge1',
      created_at: as_of_date + 'T10:00:00Z',
    },
    {
      ledger_id: 'ledger2',
      user_id: userId,
      points_delta: 50,
      source: 'badge',
      source_ref: 'badge1',
      created_at: as_of_date + 'T09:00:00Z',
    },
  ]);
}
