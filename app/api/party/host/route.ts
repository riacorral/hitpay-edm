import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { findQuestion } from '@/lib/party';
import { getAllPlayers, getPoints, getState, resetAll, setPoints, setState } from '@/lib/party-store';

export const dynamic = 'force-dynamic';

/** Host view data: state and every answer with its points. Survey Says scores itself. */
export async function GET() {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const [state, players, points] = await Promise.all([getState(), getAllPlayers(), getPoints()]);
  const answers = players.flatMap((p) =>
    Object.entries(p.answers).map(([qid, v]) => {
      const key = `${qid}|${p.email}`;
      const q = findQuestion(qid);
      const auto = q?.kind === 'choice' ? (v.a === q.answer ? 1 : 0) : 0;
      return { id: key, question_id: qid, name: p.name, answer: v.a, points: points[key] ?? auto, t: v.t };
    })
  );
  answers.sort((a, b) => a.t - b.t);
  return NextResponse.json({ questionId: state.questionId, open: state.open, answers });
}

/** Host actions: set the question, open/close answers, set points, reset everything. */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));

  if (body.action === 'set') {
    if (body.questionId !== null && !findQuestion(body.questionId)) {
      return NextResponse.json({ error: 'Unknown question' }, { status: 400 });
    }
    await setState({ questionId: body.questionId ?? null, open: !!body.open });
  } else if (body.action === 'points') {
    const points = await getPoints();
    points[String(body.id)] = Math.max(0, Math.min(5, Number(body.points) || 0));
    await setPoints(points);
  } else if (body.action === 'reset') {
    await resetAll();
  } else {
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
