import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { findQuestion, pointsFor } from '@/lib/party';
import { getAllPlayers, getPoints, getState, resetAll, setPoints, setState } from '@/lib/party-store';

export const dynamic = 'force-dynamic';

/** Host view: state, server time, and every answer with its points (auto-scored unless overridden). */
export async function GET() {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const [state, players, points] = await Promise.all([getState(), getAllPlayers(), getPoints()]);
  const opened = state.opened ?? {};
  const answers = players.flatMap((p) =>
    Object.entries(p.answers).map(([qid, v]) => {
      const key = `${qid}|${p.email}`;
      const q = findQuestion(qid);
      const auto = q ? pointsFor(q, v.a, v.t, opened[qid]) : 0;
      return { id: key, question_id: qid, name: p.name, answer: v.a, points: points[key] ?? auto, auto, t: v.t, openedAt: opened[qid] ?? null };
    })
  );
  answers.sort((a, b) => a.t - b.t);
  return NextResponse.json({ questionId: state.questionId, open: state.open, openedAt: state.openedAt ?? null, serverNow: Date.now(), answers });
}

/** Host actions: set the question (opens it now), open/close, set points, reset everything. */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));

  if (body.action === 'set') {
    const qid = body.questionId ?? null;
    if (qid !== null && !findQuestion(qid)) return NextResponse.json({ error: 'Unknown question' }, { status: 400 });
    const st = await getState();
    const now = Date.now();
    const opened = { ...(st.opened ?? {}) };
    if (qid && body.open) opened[qid] = now;
    await setState({ questionId: qid, open: !!body.open, openedAt: body.open ? now : st.openedAt, opened });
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
