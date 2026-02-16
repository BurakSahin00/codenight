import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('as_of_date') || new Date().toISOString().slice(0, 10);

  return NextResponse.json({
    users: [
      {
        user_id: 'user1',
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
      },
      {
        user_id: 'user2',
        as_of_date,
        listen_minutes_today: 90,
        unique_tracks_today: 10,
        playlist_additions_today: 1,
        shares_today: 0,
        listen_minutes_7d: 600,
        unique_tracks_7d: 40,
        shares_7d: 3,
        listen_streak_days: 3,
        total_points: 1200,
        city: 'Ankara',
        role: 'user',
      },
    ],
    leaderboard: [
      { rank: 1, user_id: 'user1', total_points: 1500 },
      { rank: 2, user_id: 'user2', total_points: 1200 },
    ],
    genres: {
      Pop: 40,
      Rock: 30,
      Jazz: 10,
      Classical: 20,
    },
    meta: { as_of_date },
  });
}
