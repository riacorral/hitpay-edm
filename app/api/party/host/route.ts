import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase';
import { findQuestion } from '@/lib/party';

export const dynamic = 'force-dynamic';

/** Host view data: state, answers for the current question, and every awarded point. */
export async function GET() {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const supabase = createAdminClient();
  const { data: state } = await supabase.from('party_state').select('question_id, open').eq('id', 1).single();
  const { data: rows } = await supabase
    .from('party_answers')
    .select('id, question_id, name, answer, points, updated_at')
    .order('updated_at', { ascending: true });
  return NextResponse.json({ questionId: state?.question_id ?? null, open: !!state?.open, answers: rows ?? [] });
}

/** Host actions: set the question, open/close answers, set points, reset everything. */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const supabase = createAdminClient();
  const now = new Date().toISOString();

  if (body.action === 'set') {
    if (body.questionId !== null && !findQuestion(body.questionId)) {
      return NextResponse.json({ error: 'Unknown question' }, { status: 400 });
    }
    await supabase.from('party_state').update({ question_id: body.questionId, open: !!body.open, updated_at: now }).eq('id', 1);
  } else if (body.action === 'points') {
    const points = Math.max(0, Math.min(5, Number(body.points) || 0));
    await supabase.from('party_answers').update({ points }).eq('id', Number(body.id));
  } else if (body.action === 'reset') {
    await supabase.from('party_answers').delete().gte('id', 0);
    await supabase.from('party_state').update({ question_id: null, open: false, updated_at: now }).eq('id', 1);
  } else {
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
