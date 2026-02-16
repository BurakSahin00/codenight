import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { userId: string } }) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('from') || new Date().toISOString().slice(0, 10);
  const { userId } = params;

  return NextResponse.json([
    {
      award_id: 'award1',
      user_id: userId,
      as_of_date,
      triggered_challenges: ['challenge1', 'challenge2'],
      selected_challenge: 'challenge1',
      suppressed_challenges: ['challenge3'],
      reward_points: 100,
      timestamp: as_of_date + 'T10:00:00Z',
    },
  ]);
}
