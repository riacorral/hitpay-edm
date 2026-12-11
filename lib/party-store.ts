// Party game storage: JSON files in a private Supabase Storage bucket (no DB tables needed).
// - party/state.json            { questionId, open }          (host writes)
// - party/points.json           { [answerKey]: points }       (host writes; answerKey = `${questionId}|${email}`)
// - party/players/<hash>.json   { email, name, answers: { [questionId]: { a, t } } }  (each player writes their own)
import { createHash } from 'crypto';
import { createAdminClient } from '@/lib/supabase';

const BUCKET = 'party-game';

export type PartyState = {
  questionId: string | null;
  open: boolean;
  openedAt?: number; // ms, when the current question opened
  opened?: Record<string, number>; // first open time per question (tiles scoring)
};
export type PlayerFile = { email: string; name: string; answers: Record<string, { a: string; t: number }> };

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

async function readJson<T>(path: string, fallback: T): Promise<T> {
  const s = await storage();
  const { data, error } = await s.download(path);
  if (error || !data) return fallback;
  try {
    return JSON.parse(await data.text()) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(path: string, value: unknown) {
  const s = await storage();
  const { error } = await s.upload(path, JSON.stringify(value), {
    upsert: true,
    contentType: 'application/json',
    cacheControl: '0',
  });
  if (error) throw error;
}

const playerPath = (email: string) =>
  `players/${createHash('sha256').update(email.toLowerCase()).digest('hex').slice(0, 24)}.json`;

export const getState = () => readJson<PartyState>('state.json', { questionId: null, open: false, opened: {} });
export const setState = (s: PartyState) => writeJson('state.json', s);
export const getPoints = () => readJson<Record<string, number>>('points.json', {});
export const setPoints = (p: Record<string, number>) => writeJson('points.json', p);
export const getPlayer = (email: string) => readJson<PlayerFile | null>(playerPath(email), null);
export const setPlayer = (f: PlayerFile) => writeJson(playerPath(f.email), f);

export async function getAllPlayers(): Promise<PlayerFile[]> {
  const s = await storage();
  const { data } = await s.list('players', { limit: 200 });
  const files = (data ?? []).filter((f) => f.name.endsWith('.json'));
  const all = await Promise.all(files.map((f) => readJson<PlayerFile | null>(`players/${f.name}`, null)));
  return all.filter((x): x is PlayerFile => !!x);
}

export async function resetAll() {
  const s = await storage();
  const { data } = await s.list('players', { limit: 200 });
  const paths = (data ?? []).map((f) => `players/${f.name}`);
  if (paths.length) await s.remove(paths);
  await setPoints({});
  await setState({ questionId: null, open: false, opened: {} });
}
