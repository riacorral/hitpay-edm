import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { PARTY_PLAYERS, findQuestion } from '@/lib/party';
import { getPlayer, getState, setPlayer, type PlayerFile } from '@/lib/party-store';

/** A player submits (or changes) their answer while the question's window is open. */
export async function POST(req: NextRequest) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? '');
  const answer = String(body?.answer ?? '').trim().slice(0, 80);
  const questionId = String(body?.questionId ?? '');
  const q = findQuestion(questionId);
  if (!PARTY_PLAYERS.includes(name) || !answer || !q) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  const state = await getState();
  const now = Date.now();
  const closesAt = (state.openedAt ?? 0) + q.window * 1000 + 1500; // small grace for slow phones
  if (!state.open || state.questionId !== questionId || now > closesAt) {
    return NextResponse.json({ error: 'Time’s up for this one!' }, { status: 409 });
  }

  const me: PlayerFile = (await getPlayer(email)) ?? { email, name, answers: {} };
  me.name = name;
  // Sing buzzer: first tap counts, later taps don't move you down the queue
  if (q.kind === 'buzz' && me.answers[questionId]) return NextResponse.json({ ok: true });
  me.answers[questionId] = { a: answer, t: now };
  try {
    await setPlayer(me);
  } catch {
    return NextResponse.json({ error: 'Could not save, try again' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
