'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PARTY_PLAYERS, findQuestion } from '@/lib/party';

type State = { questionId: string | null; open: boolean; mine: { answer: string; name: string } | null };

const NAME_KEY = 'hp-party-name';

export default function PartyPlayer() {
  const [name, setName] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const [state, setState] = useState<State | null>(null);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const lastQ = useRef<string | null>(null);

  useEffect(() => {
    try {
      setName(localStorage.getItem(NAME_KEY));
    } catch {}
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/party/state', { cache: 'no-store' });
      if (!res.ok) return;
      const s = (await res.json()) as State;
      if (s.questionId !== lastQ.current) {
        lastQ.current = s.questionId;
        setDraft('');
        setError('');
      }
      setState(s);
    } catch {}
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 2000);
    return () => clearInterval(t);
  }, [load]);

  const pick = (n: string) => {
    setName(n);
    setPicking(false);
    try {
      localStorage.setItem(NAME_KEY, n);
    } catch {}
  };

  const send = async (answer: string) => {
    if (!state?.questionId || !name || !answer.trim()) return;
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/party/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: state.questionId, name, answer }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.error || 'Could not send, try again');
      } else {
        setDraft('');
        await load();
      }
    } finally {
      setSending(false);
    }
  };

  const q = findQuestion(state?.questionId);
  const mine = state?.mine?.answer;

  return (
    <main className="min-h-screen bg-[#2465DE] text-white">
      <header className="flex items-center gap-3 px-5 py-5">
        <span className="text-xl font-extrabold">HitPay</span>
        <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#BFF3DC]">Christmas Party 🎄</span>
      </header>
      <section className="min-h-[calc(100vh-68px)] rounded-t-3xl bg-[#F9F9F6] px-5 pb-10 pt-6 text-[#0E2859]">
        {!name || picking ? (
          <>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight">Who are you?</h1>
            <div className="grid grid-cols-2 gap-2.5">
              {PARTY_PLAYERS.map((n) => (
                <button
                  key={n}
                  onClick={() => pick(n)}
                  className={`min-h-[52px] rounded-2xl border-2 bg-white px-3 text-base font-semibold ${n === name ? 'border-[#2465DE]' : 'border-gray-200'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="mb-4 text-[15px]">
              Playing as <b>{name}</b> ·{' '}
              <button className="text-[#2465DE] underline" onClick={() => setPicking(true)}>
                change
              </button>
            </p>
            {!state ? (
              <p className="py-16 text-center text-2xl font-bold">Connecting…</p>
            ) : !q ? (
              <p className="py-16 text-center text-2xl font-bold leading-snug">
                Hang tight! 🎄
                <br />
                The next solo question will pop up here.
              </p>
            ) : (
              <>
                <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.15em] text-[#2465DE]">{q.title}</p>
                <h1 className="mb-4 text-3xl font-extrabold leading-tight">{q.prompt}</h1>
                {q.emoji && <p className="mb-4 text-4xl leading-snug">{q.emoji}</p>}

                {q.kind === 'choice' && q.choices ? (
                  <>
                    <div className="mb-3 flex justify-between gap-2 text-sm font-extrabold">
                      <span className="text-[#2465DE]">● {q.left}</span>
                      <span className="text-[#E8619A]">● {q.right}</span>
                    </div>
                    <div className="grid gap-2.5">
                      {q.choices.map((v, k) => {
                        const L = 'ABCD'[k];
                        return (
                          <button
                            key={L}
                            disabled={!state.open || sending}
                            onClick={() => send(L)}
                            className={`grid grid-cols-[32px_1fr] items-center gap-x-3 gap-y-1.5 rounded-2xl border-[3px] px-4 py-3 text-left disabled:opacity-60 ${mine === L ? 'border-[#2465DE] bg-[#FFE76A]' : 'border-gray-200 bg-white'}`}
                          >
                            <b className="row-span-2 text-2xl">{L}</b>
                            <span className="block h-3 overflow-hidden rounded-md bg-[#E8619A]">
                              <i className="block h-full bg-[#2465DE]" style={{ width: `${v}%` }} />
                            </span>
                            <span className="flex justify-between text-xl font-extrabold">
                              <em className="not-italic text-[#2465DE]">{v}%</em>
                              <em className="not-italic text-[#E8619A]">{100 - v}%</em>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : state.open ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      send(draft);
                    }}
                  >
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      maxLength={80}
                      placeholder="Type your answer"
                      className="mb-2.5 min-h-[54px] w-full rounded-2xl border-2 border-gray-200 px-4 text-lg"
                    />
                    <button
                      disabled={sending || !draft.trim()}
                      className="min-h-[54px] w-full rounded-2xl bg-[#2465DE] text-lg font-bold text-white disabled:opacity-50"
                    >
                      {sending ? 'Sending…' : mine ? 'Change answer' : 'Send'}
                    </button>
                  </form>
                ) : null}

                {error && <p className="mt-4 rounded-xl bg-red-100 px-4 py-3 text-[15px] text-red-800">{error}</p>}
                {mine ? (
                  <p className="mt-4 rounded-xl bg-[#BFF3DC] px-4 py-3 text-[15px]">
                    {state.open ? 'Got it! ' : 'Answers closed. '}Your answer: <b>{mine}</b>
                  </p>
                ) : !state.open ? (
                  <p className="mt-4 rounded-xl bg-[#BFF3DC] px-4 py-3 text-[15px]">Answers are closed for this one.</p>
                ) : null}
              </>
            )}
          </>
        )}
      </section>
    </main>
  );
}
