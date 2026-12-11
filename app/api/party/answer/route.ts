import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase';
import { PARTY_PLAYERS, findQuestion } from '@/lib/party';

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

  const supabase = createAdminClient();
  const { data: state } = await supabase.from('party_state').select('question_id, open').eq('id', 1).single();
  if (!state?.open || state.question_id !== questionId) {
    return NextResponse.json({ error: 'Answers are closed for this one' }, { status: 409 });
  }

  const q = findQuestion(questionId)!;
  // Survey Says scores itself; text answers are marked by the host
  const auto = q.kind === 'choice' ? (answer === q.answer ? 1 : 0) : undefined;
  const row: Record<string, unknown> = { question_id: questionId, email, name, answer, updated_at: new Date().toISOString() };
  if (auto !== undefined) row.points = auto;

  const { error } = await supabase.from('party_answers').upsert(row, { onConflict: 'question_id,email' });
  if (error) return NextResponse.json({ error: 'Could not save' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
