import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    {
      challenge_id: 'challenge1',
      challenge_name: 'Listen 100 Minutes',
      challenge_type: 'listening',
      condition: '>=100 minutes',
      reward_points: 100,
      priority: 1,
      is_active: true,
    },
    {
      challenge_id: 'challenge2',
      challenge_name: 'Share 5 Tracks',
      challenge_type: 'sharing',
      condition: '>=5 shares',
      reward_points: 50,
      priority: 2,
      is_active: true,
    },
    {
      challenge_id: 'challenge3',
      challenge_name: 'Add 3 Playlists',
      challenge_type: 'playlist',
      condition: '>=3 additions',
      reward_points: 30,
      priority: 3,
      is_active: false,
    },
  ]);
}
