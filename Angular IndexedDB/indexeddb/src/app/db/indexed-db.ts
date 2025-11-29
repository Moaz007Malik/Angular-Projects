// src/app/db/indexed-db.ts
import { openDB, DBSchema, IDBPDatabase } from 'idb';

// src/app/db/indexed-db.ts
interface UniversityDB extends DBSchema {
  courses: {
    key: number;
    value: {
      id?: number;
      name: string;
      code: string;
      teacher: string;
      semester: string;
    };
    indexes: { 'by-teacher': string };
  };
}

let dbPromise: Promise<IDBPDatabase<UniversityDB>>;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<UniversityDB>('UniversityDB', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('courses')) {
          const store = db.createObjectStore('courses', {
            keyPath: 'id',
            autoIncrement: true,
          });
          store.createIndex('by-teacher', 'teacher');
        }
      },
    });
  }
  return dbPromise;
}

