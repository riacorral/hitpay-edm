import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { PARTY_PLAYERS, findQuestion } from '@/lib/party';
import { addAnswer, getMyAnswers, getState } from '@/lib/party-store';

/** A player submits (or changes) their answer while the question's window is open. */
export async function POST(req: NextRequest) {
  const now = Date.now(); // time the answer arrived, before any slow storage calls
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
  const openedAt = state.openedAt ?? 0;
  if (!state.open || state.questionId !== questionId || now < openedAt - 500 || now > openedAt + q.window * 1000 + 2500) {
    return NextResponse.json({ error: 'Answers are closed for this one.' }, { status: 409 });
  }
  // Sing buzzer: first tap counts, later taps don't move you down the queue
  if (q.kind === 'buzz' && (await getMyAnswers(questionId, email)).length) return NextResponse.json({ ok: true });
  try {
    await addAnswer(questionId, email, name, answer);
  } catch {
    return NextResponse.json({ error: 'Could not save, try again' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
