import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'weather_app.db';

export interface SavedLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

export const initDatabase = async () => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL
    );
  `);
};

export const addLocation = async (name: string, latitude: number, longitude: number): Promise<boolean> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  
  // Check limit (max 5)
  const countResult = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM locations');
  if (countResult && countResult.count >= 5) {
    return false;
  }

  try {
    await db.runAsync(
      'INSERT INTO locations (name, latitude, longitude) VALUES (?, ?, ?)',
      [name, latitude, longitude]
    );
    return true;
  } catch (error) {
    console.error('Error adding location:', error);
    return false;
  }
};

export const getLocations = async (): Promise<SavedLocation[]> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  return await db.getAllAsync<SavedLocation>('SELECT * FROM locations');
};

export const deleteLocation = async (id: number): Promise<void> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  await db.runAsync('DELETE FROM locations WHERE id = ?', [id]);
};

export const getLocationsCount = async (): Promise<number> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM locations');
  return result ? result.count : 0;
};
