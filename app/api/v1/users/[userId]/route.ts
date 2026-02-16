import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { userId: string } }) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('as_of_date') || new Date().toISOString().slice(0, 10);
  const { userId } = params;

  return NextResponse.json({
    user_id: userId,
    as_of_date,
    listen_minutes_today: 120,
    unique_tracks_today: 15,
    playlist_additions_today: 2,
    shares_today: 1,
    listen_minutes_7d: 800,
    unique_tracks_7d: 60,
    shares_7d: 7,
    listen_streak_days: 5,
    total_points: 1500,
    city: 'Istanbul',
    role: 'admin',
  });
}
