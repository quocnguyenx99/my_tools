import { kv } from "@vercel/kv";

export type VocabItem = {
  word: string;
  pronunciation?: string;
  meaningEn?: string;
  meaningVi?: string;
  synonyms?: string[];
  example?: string;
};
export type DayFile = {
  meta: { dateISO: string };
  items: VocabItem[];
};

export function toVocabItem(it: unknown): VocabItem | null {
  if (!it || typeof it !== "object" || Array.isArray(it)) return null;
  const obj = it as Record<string, unknown>;
  const word = typeof obj.word === "string" ? obj.word : undefined;
  if (!word) return null;
  const pronunciation = typeof obj.pronunciation === "string" ? obj.pronunciation : undefined;
  const meaningEn = typeof obj.meaningEn === "string" ? obj.meaningEn : undefined;
  const meaningVi = typeof obj.meaningVi === "string" ? obj.meaningVi : undefined;
  const example = typeof obj.example === "string" ? obj.example : undefined;
  const synRaw = obj.synonyms;
  const synonyms = Array.isArray(synRaw)
    ? (synRaw as unknown[]).filter((s): s is string => typeof s === "string")
    : undefined;
  return { word, pronunciation, meaningEn, meaningVi, synonyms, example };
}

export function normalizeArray(input: unknown): VocabItem[] {
  if (!Array.isArray(input)) return [];
  return (input as unknown[]).map(toVocabItem).filter((x): x is VocabItem => x !== null);
}

// KV-based functions
export async function getNextDayNumber(): Promise<number> {
  const keys = await kv.keys("day-*");
  let max = 0;
  for (const key of keys) {
    const n = parseDayNumber(key);
    if (n && n > max) max = n;
  }
  return max + 1;
}

export async function saveDayFile(key: string, data: DayFile): Promise<void> {
  await kv.set(key, JSON.stringify(data));
}

export async function getDayFile(key: string): Promise<DayFile | null> {
  const data = await kv.get<string>(key);
  return data ? JSON.parse(data) : null;
}

export async function listDayFiles(): Promise<string[]> {
  return await kv.keys("day-*");
}

export async function deleteDayFile(key: string): Promise<void> {
  await kv.del(key);
}

export function parseDayNumber(fileName: string) {
  const m = fileName.match(/^day-(\d+)$/i);
  return m ? parseInt(m[1]!, 10) : null;
}