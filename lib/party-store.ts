// Party game storage in a private Supabase Storage bucket, no DB tables needed.
// Storage objects can be served stale by the CDN, so nothing is ever overwritten:
// - state/<ms>.json and points/<ms>.json are new files per write; the newest name wins (list() is uncached).
// - Answers live entirely in file names under ans/: "<qid>!<emailhash>!<ms>!<base64url(json{n,a,e})>".
//   One list() call returns every answer, with no downloads.
import { createHash } from 'crypto';
import { createAdminClient } from '@/lib/supabase';

const BUCKET = 'party-game';

export type PartyState = {
  questionId: string | null;
  open: boolean;
  openedAt?: number;
  opened?: Record<string, number>;
};
export type AnswerRow = { qid: string; email: string; name: string; a: string; t: number };

let bucketReady = false;
async function storage() {
  const supabase = createAdminClient();
  if (!bucketReady) {
    const { data } = await supabase.storage.getBucket(BUCKET);
    if (!data) await supabase.storage.createBucket(BUCKET, { public: false });
    bucketReady = true;
  }
  return supabase.storage.from(BUCKET);
}

const pad = (n: number) => String(n).padStart(15, '0');
const hash = (email: string) => createHash('sha256').update(email.toLowerCase()).digest('hex').slice(0, 16);

async function listAll(folder: string) {
  const s = await storage();
  const out: { name: string }[] = [];
  for (let offset = 0; offset < 20000; offset += 1000) {
    const { data, error } = await s.list(folder, { limit: 1000, offset, sortBy: { column: 'name', order: 'asc' } });
    if (error || !data?.length) break;
    out.push(...data.filter((f) => f.name && !f.name.startsWith('.')));
    if (data.length < 1000) break;
  }
  return out;
}

async function readLatest<T>(folder: string, fallback: T): Promise<T> {
  const s = await storage();
  const { data } = await s.list(folder, { limit: 1, sortBy: { column: 'name', order: 'desc' } });
  const f = data?.find((x) => x.name.endsWith('.json'));
  if (!f) return fallback;
  const { data: blob } = await s.download(`${folder}/${f.name}`);
  if (!blob) return fallback;
  try {
    return JSON.parse(await blob.text()) as T;
  } catch {
    return fallback;
  }
}

async function writeVersion(folder: string, value: unknown) {
  const s = await storage();
  const name = `${pad(Date.now())}-${Math.random().toString(36).slice(2, 6)}.json`;
  const { error } = await s.upload(`${folder}/${name}`, JSON.stringify(value), { contentType: 'application/json' });
  if (error) throw error;
  // keep the folder small: now and then drop all but the newest 5 versions
  if (Math.random() > 0.25) return;
  const { data } = await s.list(folder, { limit: 100, sortBy: { column: 'name', order: 'desc' } });
  const old = (data ?? []).slice(5).map((f) => `${folder}/${f.name}`);
  if (old.length) await s.remove(old);
}

export const getState = () => readLatest<PartyState>('state', { questionId: null, open: false, opened: {} });
export const setState = (st: PartyState) => writeVersion('state', st);
export const getPoints = () => readLatest<Record<string, number>>('points', {});
export const setPoints = (p: Record<string, number>) => writeVersion('points', p);

const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
const unb64 = (s: string) => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));

export async function addAnswer(qid: string, email: string, name: string, a: string) {
  const s = await storage();
  const file = `ans/${qid}!${hash(email)}!${pad(Date.now())}!${b64({ n: name, a, e: email })}`;
  const { error } = await s.upload(file, '1', { contentType: 'text/plain' });
  if (error) throw error;
}

function parse(name: string): AnswerRow | null {
  const [qid, , ts, enc] = name.split('!');
  if (!qid || !ts || !enc) return null;
  try {
    const o = unb64(enc);
    return { qid, email: String(o.e), name: String(o.n), a: String(o.a), t: Number(ts) };
  } catch {
    return null;
  }
}

/** Every answer row, oldest first (all versions; callers pick latest or first per person). */
export async function getAllAnswers(): Promise<AnswerRow[]> {
  return (await listAll('ans')).map((f) => parse(f.name)).filter((x): x is AnswerRow => !!x);
}

/** This player's rows for one question. */
export async function getMyAnswers(qid: string, email: string): Promise<AnswerRow[]> {
  const s = await storage();
  const { data } = await s.list('ans', { limit: 100, search: `${qid}!${hash(email)}!` });
  return (data ?? [])
    .map((f) => parse(f.name))
    .filter((x): x is AnswerRow => !!x && x.qid === qid)
    .sort((a, b) => a.t - b.t);
}

export async function resetAll() {
  // Back to the waiting screen first, so phones and host reset straight away even if clean-up is slow
  await setState({ questionId: null, open: false, opened: {} });
  await setPoints({});
  const s = await storage();
  for (const folder of ['ans', 'players']) {
    const files = await listAll(folder);
    for (let i = 0; i < files.length; i += 500) {
      await s.remove(files.slice(i, i + 500).map((f) => `${folder}/${f.name}`));
    }
  }
}
