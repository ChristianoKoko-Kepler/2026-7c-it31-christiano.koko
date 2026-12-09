// Aufgabe 4 – SqliteStore: dauerhafte Speicherung in SQLite via Drizzle ORM.
import { eq } from 'drizzle-orm'
import type { Item, ItemInput, ItemPatch } from '../shared/schemas'
import { items } from './db/schema'
import type { Store } from './store'
import type { openDb } from './db'

type Db = Awaited<ReturnType<typeof openDb>>

export async function createSqliteStore(db: Db, seed: Item[] = []): Promise<Store> {
  // Demodaten nur beim allerersten Start einfügen (Tabelle noch leer)
  if ((await db.select().from(items)).length === 0 && seed.length > 0) {
    await db.insert(items).values(seed)
  }

  return {
    async list() {
      return db.select().from(items)
    },
    async create(input: ItemInput) {
      const [row] = await db
        .insert(items)
        .values({ ...input, done: false, createdAt: new Date().toISOString() })
        .returning()
      return row
    },
    async update(id: number, patch: ItemPatch) {
      const [row] = await db.update(items).set(patch).where(eq(items.id, id)).returning()
      return row
    },
    async remove(id: number) {
      const rows = await db.delete(items).where(eq(items.id, id)).returning()
      return rows.length > 0
    },
  }
}