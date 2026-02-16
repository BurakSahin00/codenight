import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { userId: string } }) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('as_of_date') || new Date().toISOString().slice(0, 10);
  const { userId } = params;

  return NextResponse.json([
    {
      user_id: userId,
      badge_id: 'badge1',
      awarded_at: as_of_date + 'T09:00:00Z',
    },
    {
      user_id: userId,
      badge_id: 'badge2',
      awarded_at: as_of_date + 'T08:00:00Z',
    },
  ]);
}
