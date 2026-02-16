import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('as_of_date') || new Date().toISOString().slice(0, 10);

  return NextResponse.json([
    { rank: 1, user_id: 'user1', total_points: 1500 },
    { rank: 2, user_id: 'user2', total_points: 1200 },
  ]);
}
