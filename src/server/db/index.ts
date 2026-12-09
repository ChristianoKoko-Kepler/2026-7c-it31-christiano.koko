// Aufgabe 4 – Datenbank öffnen + Migrationen anwenden.
// Treiber: libSQL = SQLite-kompatibel. Lokal eine Datei (data/app.db),
// derselbe Code funktioniert später auch mit Turso (Cloud).
import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import { migrate } from 'drizzle-orm/libsql/migrator'

export async function openDb(url = `file:${process.env.DATABASE_PATH ?? './data/app.db'}`) {
  const db = drizzle(createClient({ url }))
  await migrate(db, { migrationsFolder: './drizzle' }) // legt/ändert Tabellen anhand der Migrationen
  return db
}