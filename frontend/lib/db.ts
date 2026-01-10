import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), '..', 'market_sentiment.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
    if (!db) {
        db = new Database(dbPath, {
            verbose: process.env.NODE_ENV === 'development' ? console.log : undefined
        });

        // Enable foreign keys
        db.pragma('foreign_keys = ON');
    }

    return db;
}

export function closeDb(): void {
    if (db) {
        db.close();
        db = null;
    }
}

// Helper function to run queries safely
export function query<T = any>(sql: string, params: any[] = []): T[] {
    const database = getDb();
    const stmt = database.prepare(sql);
    return stmt.all(...params) as T[];
}

// Helper function to get single row
export function queryOne<T = any>(sql: string, params: any[] = []): T | null {
    const database = getDb();
    const stmt = database.prepare(sql);
    const result = stmt.get(...params) as T | undefined;
    return result || null;
}

// Helper function for INSERT/UPDATE/DELETE
export function execute(sql: string, params: any[] = []): Database.RunResult {
    const database = getDb();
    const stmt = database.prepare(sql);
    return stmt.run(...params);
}

// Helper for transactions
export function transaction<T>(callback: () => T): T {
    const database = getDb();
    return database.transaction(callback)();
}
