import { SQLiteProvider } from "expo-sqlite";

export default function DatabaseConnection({ children }) {
  return (
    <SQLiteProvider
      databaseName="icinemadb.db"
      onInit={async (db) => {
        await db.execAsync(`PRAGMA journal_mode = WAL;`);
        await db.execAsync(`PRAGMA foreign_keys = ON;`);

        // Base users table
        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
          );
        `);

        const cols = await db.getAllAsync(`PRAGMA table_info(users);`);
        const names = cols.map((c) => c.name);
        if (!names.includes("firstName")) await db.execAsync(`ALTER TABLE users ADD COLUMN firstName TEXT;`);
        if (!names.includes("lastName"))  await db.execAsync(`ALTER TABLE users ADD COLUMN lastName  TEXT;`);

        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS favorites (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER NOT NULL,
            imdbID TEXT NOT NULL,
            title TEXT,
            year TEXT,
            poster TEXT,
            UNIQUE(userId, imdbID),
            FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
          );
        `);
      }}
      options={{ useNewConnection: false }}
    >
      {children}
    </SQLiteProvider>
  );
}
