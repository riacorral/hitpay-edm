import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { PARTY_PLAYERS, findQuestion } from '@/lib/party';
import { getPlayer, getState, setPlayer, type PlayerFile } from '@/lib/party-store';

/** A player submits (or changes) their answer to the open question. */
export async function POST(req: NextRequest) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? '');
  const answer = String(body?.answer ?? '').trim().slice(0, 80);
  const questionId = String(body?.questionId ?? '');
  if (!PARTY_PLAYERS.includes(name) || !answer || !findQuestion(questionId)) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  const state = await getState();
  if (!state.open || state.questionId !== questionId) {
    return NextResponse.json({ error: 'Answers are closed for this one' }, { status: 409 });
  }

  const me: PlayerFile = (await getPlayer(email)) ?? { email, name, answers: {} };
  me.name = name;
  me.answers[questionId] = { a: answer, t: Date.now() };
  try {
    await setPlayer(me);
  } catch {
    return NextResponse.json({ error: 'Could not save, try again' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
