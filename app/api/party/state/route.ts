import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { getPlayer, getState } from '@/lib/party-store';

export const dynamic = 'force-dynamic';

/** Current question, when it opened, server time (for countdowns), plus this player's saved answer. */
export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const [state, me] = await Promise.all([getState(), getPlayer(email)]);
  const a = state.questionId ? me?.answers?.[state.questionId]?.a : undefined;
  return NextResponse.json({
    questionId: state.questionId,
    open: state.open,
    openedAt: state.openedAt ?? null,
    serverNow: Date.now(),
    mine: a ? { answer: a, name: me!.name } : null,
  });
}
