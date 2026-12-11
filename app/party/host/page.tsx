'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PARTY_PLAYERS, PARTY_QUESTIONS, PARTY_ROUNDS, findQuestion } from '@/lib/party';

type Answer = { id: string; question_id: string; name: string; answer: string; points: number; auto: number; t: number; openedAt: number | null };
type HostData = { questionId: string | null; open: boolean; openedAt: number | null; serverNow: number; answers: Answer[] };

export default function PartyHost() {
  const [data, setData] = useState<HostData | null>(null);
  const [busy, setBusy] = useState(false);
  const [autoOn, setAutoOn] = useState(true);
  const [now, setNow] = useState(Date.now());
  const skew = useRef(0);
  const advancedFor = useRef<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/party/host', { cache: 'no-store' });
      if (res.ok) {
        const j = (await res.json()) as HostData;
        skew.current = j.serverNow - Date.now();
        setData(j);
      }
    } catch {}
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 1500);
    const c = setInterval(() => setNow(Date.now()), 250);
    return () => {
      clearInterval(t);
      clearInterval(c);
    };
  }, [load]);

  const act = async (body: Record<string, unknown>) => {
    setBusy(true);
    try {
      await fetch('/api/party/host', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      await load();
    } finally {
      setBusy(false);
    }
  };

  const q = findQuestion(data?.questionId);
  const idx = q ? PARTY_QUESTIONS.findIndex((x) => x.id === q.id) : -1;
  const current = (data?.answers ?? []).filter((a) => a.question_id === data?.questionId);
  const elapsed = data?.openedAt ? (now + skew.current - data.openedAt) / 1000 : 0;
  const left = q && data?.open && data.openedAt ? Math.max(0, Math.ceil(q.window - elapsed)) : 0;

  // Auto-next: same schedule as the Game Show (answer window + hold), within the round only
  useEffect(() => {
    if (!autoOn || !q || q.hold == null || !data?.open || !data.openedAt || busy) return;
    if (elapsed < q.window + q.hold || advancedFor.current === `${q.id}@${data.openedAt}`) return;
    advancedFor.current = `${q.id}@${data.openedAt}`;
    const nx = PARTY_QUESTIONS[idx + 1];
    if (nx && nx.round === q.round) act({ action: 'set', questionId: nx.id, open: true });
    else act({ action: 'set', questionId: null, open: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);

  // Solo totals per player per round, for copying into the Game Show solo scores
  const totals = useMemo(() => {
    const t: Record<string, number[]> = {};
    PARTY_PLAYERS.forEach((n) => (t[n] = PARTY_ROUNDS.map(() => 0)));
    for (const a of data?.answers ?? []) {
      const r = PARTY_ROUNDS.indexOf(findQuestion(a.question_id)?.round as (typeof PARTY_ROUNDS)[number]);
      if (r >= 0 && t[a.name]) t[a.name][r] += a.points;
    }
    return Object.entries(t)
      .map(([n, r]) => ({ n, r, sum: r.reduce((x, y) => x + y, 0) }))
      .sort((a, b) => b.sum - a.sum || a.n.localeCompare(b.n));
  }, [data]);

  const go = (i: number) => {
    const next = PARTY_QUESTIONS[Math.max(0, Math.min(PARTY_QUESTIONS.length - 1, i))];
    act({ action: 'set', questionId: next.id, open: true });
  };

  return (
    <main className="mx-auto max-w-5xl p-6 text-[#0E2859]">
      <h1 className="mb-1 text-2xl font-extrabold">Party host · phone answers</h1>
      <p className="mb-5 text-sm text-gray-600">
        Players open <b>/party</b> on their phones. Press ▶ Play for a round: phones count down 3‑2‑1, then questions run on the same timers as the Game Show.
      </p>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PARTY_ROUNDS.map((r) => {
          const first = PARTY_QUESTIONS.find((x) => x.round === r)!;
          return (
            <button
              key={r}
              disabled={busy}
              onClick={() => {
                setAutoOn(true);
                act({ action: 'set', questionId: first.id, open: true, countdown: 3 });
              }}
              className="min-h-[72px] rounded-2xl bg-[#2465DE] px-4 text-left font-bold text-white"
            >
              ▶ Play
              <span className="block text-sm font-semibold opacity-90">{first.title.split(' · ')[0]}</span>
            </button>
          );
        })}
      </div>
      {q && data?.open && data.openedAt && elapsed < 0 && (
        <p className="mb-4 rounded-2xl bg-[#FFE76A] px-5 py-4 text-2xl font-extrabold">
          Phones counting down: {Math.ceil(-elapsed)}… move the Game Show to {q.title} on “GO”
        </p>
      )}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select
          className="min-h-[44px] rounded-xl border border-gray-300 bg-white px-3"
          value={data?.questionId ?? ''}
          onChange={(e) => (e.target.value ? act({ action: 'set', questionId: e.target.value, open: true }) : act({ action: 'set', questionId: null, open: false }))}
        >
          <option value="">— Waiting screen —</option>
          {PARTY_QUESTIONS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.title}
            </option>
          ))}
        </select>
        <button disabled={busy} onClick={() => go(idx - 1)} className="min-h-[44px] rounded-xl border border-gray-300 bg-white px-4 font-semibold">
          ← Prev
        </button>
        <button disabled={busy} onClick={() => go(idx + 1)} className="min-h-[44px] rounded-xl bg-[#2465DE] px-4 font-semibold text-white">
          Next →
        </button>
        <button
          onClick={() => setAutoOn((v) => !v)}
          className={`min-h-[44px] rounded-xl px-4 font-semibold ${autoOn ? 'bg-[#BFF3DC]' : 'bg-gray-200'}`}
        >
          {autoOn ? '⏩ Auto-next on' : '⏸ Auto-next off'}
        </button>
        {q && (
          <button
            disabled={busy}
            onClick={() => act({ action: 'set', questionId: q.id, open: !data?.open })}
            className={`min-h-[44px] rounded-xl px-4 font-semibold ${data?.open ? 'bg-[#FFE76A]' : 'bg-gray-200'}`}
          >
            {data?.open ? (left > 0 ? `🔓 ${left}s left · tap to lock` : '⏱ Time’s up · tap to lock') : '🔒 Locked · tap to reopen (restarts timer)'}
          </button>
        )}
      </div>

      {q && (
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#2465DE]">{q.title}</p>
          <p className="mb-1 text-lg font-bold">
            {q.prompt} {q.emoji}
          </p>
          {q.answer && <p className="mb-4 text-sm text-gray-600">Answer: <b>{q.answer}</b></p>}
          <p className="mb-2 font-bold">
            {q.kind === 'buzz' ? `🎤 Sing queue (${current.length})` : `📱 ${current.length} answer${current.length === 1 ? '' : 's'}`}
          </p>
          {current.length === 0 ? (
            <p className="text-sm text-gray-500">No answers yet.</p>
          ) : (
            <div className="grid gap-1.5">
              {current.map((a) => (
                <div
                  key={a.id}
                  className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] items-center gap-3 rounded-xl border px-3 py-2 ${a.points > 0 ? 'border-green-300 bg-green-50' : 'border-gray-200'}`}
                >
                  <b>
                    {q.kind === 'buzz' ? `${current.indexOf(a) + 1}. ` : ''}
                    {a.name}
                  </b>
                  <span className="break-words">
                    {q.kind === 'buzz' ? `tapped at ${a.openedAt ? ((a.t - a.openedAt) / 1000).toFixed(1) : '?'}s` : a.answer}
                    {a.auto > 0 && <span className="ml-2 text-xs font-bold text-green-700">auto ✓ {a.auto}</span>}
                  </span>
                  <span className="flex items-center gap-1">
                    {[0, 1, 2, 3].map((p) => (
                      <button
                        key={p}
                        onClick={() => act({ action: 'points', id: a.id, points: p })}
                        className={`h-9 w-9 rounded-lg text-sm font-bold ${a.points === p ? 'bg-[#2465DE] text-white' : 'bg-gray-100'}`}
                      >
                        {p}
                      </button>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-3 text-xs text-gray-500">
            {q.kind === 'choice'
              ? 'Survey Says scores itself: right letter = 1 pt.'
              : q.kind === 'buzz'
                ? 'First to tap gets the screen. Ask title (1), singer (1), sing it (+1), then set their points.'
                : q.round === 'R4 Tiles'
                  ? 'Right names score themselves: 3 pts with 0–3 tiles open, 2 with 4–6, 1 with 7–9. Tap a number to override.'
                  : 'Right titles score themselves (easy 1, difficult 2, hard 3, bonus 1). Tap a number to override.'}
          </p>
        </section>
      )}

      <h2 className="mb-2 text-xl font-extrabold">Solo totals</h2>
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="px-3 py-2">Player</th>
              {PARTY_ROUNDS.map((r) => (
                <th key={r} className="px-3 py-2 text-right">{r}</th>
              ))}
              <th className="px-3 py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {totals.map((t) => (
              <tr key={t.n} className="border-b last:border-0">
                <td className="px-3 py-1.5 font-semibold">{t.n}</td>
                {t.r.map((v, i) => (
                  <td key={i} className="px-3 py-1.5 text-right tabular-nums">{v}</td>
                ))}
                <td className="px-3 py-1.5 text-right font-bold tabular-nums">{t.sum}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={() => {
          if (window.confirm('Delete every answer and start fresh?')) act({ action: 'reset' });
        }}
        className="mt-6 text-sm text-red-700 underline"
      >
        Reset all answers (after testing)
      </button>
    </main>
  );
}
