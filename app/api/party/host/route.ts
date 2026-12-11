import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { findQuestion, pointsFor } from '@/lib/party';
import { getAllAnswers, getPoints, getState, resetAll, setPoints, setState } from '@/lib/party-store';

export const dynamic = 'force-dynamic';

/** Host view: state, server time, and each person's answer per question with points (auto unless overridden). */
export async function GET() {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const [state, rows, points] = await Promise.all([getState(), getAllAnswers(), getPoints()]);
  const opened = state.opened ?? {};
  // one row per person per question: latest answer (buzz: first tap)
  const pick = new Map<string, (typeof rows)[number]>();
  for (const r of rows) {
    const k = `${r.qid}|${r.email}`;
    const q = findQuestion(r.qid);
    const cur = pick.get(k);
    if (!cur || (q?.kind === 'buzz' ? r.t < cur.t : r.t > cur.t)) pick.set(k, r);
  }
  const answers = [...pick.entries()].map(([key, v]) => {
    const q = findQuestion(v.qid);
    const auto = q ? pointsFor(q, v.a, v.t, opened[v.qid]) : 0;
    return { id: key, question_id: v.qid, name: v.name, answer: v.a, points: points[key] ?? auto, auto, t: v.t, openedAt: opened[v.qid] ?? null };
  });
  answers.sort((a, b) => a.t - b.t);
  // Puzzle Tiles: fastest correct answer 3 pts, other correct answers 1, nothing for your own photo
  const fastest = new Set<string>();
  for (const a of answers) {
    const q = findQuestion(a.question_id);
    if (!q || q.round !== 'R4 Tiles') continue;
    if (a.name === q.answer) {
      a.auto = 0;
    } else if (a.auto > 0 && !fastest.has(a.question_id)) {
      fastest.add(a.question_id);
      a.auto = 3;
    }
    if (points[a.id] === undefined) a.points = a.auto;
  }
  return NextResponse.json(
    { questionId: state.questionId, open: state.open, openedAt: state.openedAt ?? null, serverNow: Date.now(), answers },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

/** Host actions: set the question (opens it now, or after a countdown), open/close, set points, reset. */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  // Old host tabs (opened before today's updates) had auto-next built in; ignore anything they send
  if (body.v !== 3) return NextResponse.json({ error: 'Old host page: please refresh' }, { status: 409 });

  if (body.action === 'set') {
    const qid = body.questionId ?? null;
    if (qid !== null && !findQuestion(qid)) return NextResponse.json({ error: 'Unknown question' }, { status: 400 });
    const st = await getState();
    const at = Date.now() + Math.max(0, Math.min(10, Number(body.countdown) || 0)) * 1000;
    const opened = { ...(st.opened ?? {}) };
    if (qid && body.open) opened[qid] = at;
    await setState({ questionId: qid, open: !!body.open, openedAt: body.open ? at : st.openedAt, opened });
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
