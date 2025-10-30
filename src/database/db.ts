import {open} from '@op-engineering/op-sqlite';
import type {DB} from '@op-engineering/op-sqlite';

let dbInstance: DB | null = null;

export const getDatabase = (): DB => {
  if (dbInstance) {
    return dbInstance;
  }

  try {
    dbInstance = open({name: 'award_registration.db'});
    console.log('Database opened successfully');
    initializeTables(dbInstance);
    return dbInstance;
  } catch (error) {
    console.error('Error opening database:', error);
    throw error;
  }
};

const initializeTables = (db: DB): void => {
  try {
    // Create prizes table
    db.execute(`
      CREATE TABLE IF NOT EXISTS prizes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        total_quantity INTEGER NOT NULL,
        notes TEXT
      );
    `);

    // Create winners table
    db.execute(`
      CREATE TABLE IF NOT EXISTS winners (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        prize_id INTEGER NOT NULL,
        employee_info TEXT NOT NULL,
        registered_at TEXT NOT NULL,
        FOREIGN KEY (prize_id) REFERENCES prizes(id) ON DELETE CASCADE
      );
    `);

    console.log('Tables initialized successfully');
  } catch (error) {
    console.error('Error initializing tables:', error);
    throw error;
  }
};

export const closeDatabase = (): void => {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
    console.log('Database closed');
  }
};
