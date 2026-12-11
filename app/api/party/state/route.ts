import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { getMyAnswers, getState } from '@/lib/party-store';

export const dynamic = 'force-dynamic';

/** Current question, when it opens/opened, server time (for countdowns), plus this player's answer. */
export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const state = await getState();
  const rows = state.questionId ? await getMyAnswers(state.questionId, email) : [];
  const last = rows[rows.length - 1];
  return NextResponse.json(
    {
      questionId: state.questionId,
      open: state.open,
      openedAt: state.openedAt ?? null,
      serverNow: Date.now(),
      mine: last ? { answer: last.a, name: last.name } : null,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
