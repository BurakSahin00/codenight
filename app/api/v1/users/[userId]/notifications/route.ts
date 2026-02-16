import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { userId: string } }) {
  const url = new URL(request.url);
  const as_of_date = url.searchParams.get('from') || new Date().toISOString().slice(0, 10);
  const { userId } = params;

  return NextResponse.json([
    {
      notification_id: 'notif1',
      user_id: userId,
      channel: 'email',
      message: 'Welcome to the challenge!',
      sent_at: as_of_date + 'T07:00:00Z',
    },
    {
      notification_id: 'notif2',
      user_id: userId,
      channel: 'sms',
      message: 'You earned a badge!',
      sent_at: as_of_date + 'T06:00:00Z',
    },
  ]);
}
