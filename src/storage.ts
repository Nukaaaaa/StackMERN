import { readFile, writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = `${__dirname}/../data/data.json`;

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
};

let cache: Todo[] | null = null;

// Simple write queue to serialize writes and avoid concurrent file modifications.
let lastWrite = Promise.resolve();

async function ensureDataFile() {
  try {
    // touch-read; if missing, create
    await readFile(DATA_PATH, 'utf8');
  } catch {
    await mkdir(`${__dirname}/../data`, { recursive: true });
    await writeFile(DATA_PATH, '[]', 'utf8');
  }
}

export async function loadAll(): Promise<Todo[]> {
  if (cache) return cache;
  await ensureDataFile();
  const raw = await readFile(DATA_PATH, 'utf8');
  cache = JSON.parse(raw) as Todo[];
  return cache;
}

async function persist(all: Todo[]) {
  // Chain onto lastWrite to serialize
  lastWrite = lastWrite.then(() =>
    writeFile(DATA_PATH, JSON.stringify(all, null, 2), 'utf8')
  );
  await lastWrite;
}

export async function add(title: string): Promise<Todo> {
  const now = new Date().toISOString();
  const todo: Todo = {
    id: crypto.randomUUID(),
    title: title.trim(),
    completed: false,
    createdAt: now,
    updatedAt: now
  };
  const all = await loadAll();
  all.push(todo);
  await persist(all);
  return todo;
}

export async function getAll(): Promise<Todo[]> {
  return loadAll();
}

export async function getById(id: string): Promise<Todo | undefined> {
  const all = await loadAll();
  return all.find(t => t.id === id);
}

export async function update(
  id: string,
  patch: Partial<Pick<Todo, 'title' | 'completed'>>
): Promise<Todo | undefined> {
  const all = await loadAll();
  const idx = all.findIndex(t => t.id === id);
  if (idx === -1) return undefined;
  const existing = all[idx];
  const updated: Todo = {
    ...existing,
    ...patch,
    title: patch.title?.trim() ?? existing.title,
    updatedAt: new Date().toISOString()
  };
  all[idx] = updated;
  await persist(all);
  return updated;
}

export async function remove(id: string): Promise<boolean> {
  const all = await loadAll();
  const before = all.length;
  const next = all.filter(t => t.id !== id);
  if (next.length === before) return false;
  cache = next;
  await persist(next);
  return true;
}

export async function clearCompleted(): Promise<number> {
  const all = await loadAll();
  const next = all.filter(t => !t.completed);
  const removed = all.length - next.length;
  cache = next;
  await persist(next);
  return removed;
}
