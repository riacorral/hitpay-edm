import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** Current question + whether answers are open, plus this player's saved answer. */
export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = createAdminClient();
  const { data: state } = await supabase.from('party_state').select('question_id, open').eq('id', 1).single();
  let mine: { answer: string; name: string } | null = null;
  if (state?.question_id) {
    const { data } = await supabase
      .from('party_answers')
      .select('answer, name')
      .eq('question_id', state.question_id)
      .eq('email', email)
      .maybeSingle();
    mine = data ?? null;
  }
  return NextResponse.json({ questionId: state?.question_id ?? null, open: !!state?.open, mine });
}
