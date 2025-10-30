import {getDatabase} from './db';
import {Prize, Winner} from '../store/types';

// Prize operations
export const getAllPrizes = async (): Promise<Prize[]> => {
  const db = getDatabase();
  const results = await db.execute('SELECT * FROM prizes ORDER BY id DESC');
  return (results.rows as unknown as Prize[]) || [];
};

export const createPrize = async (
  name: string,
  totalQuantity: number,
  notes: string,
): Promise<number> => {
  const db = getDatabase();
  const result = await db.execute(
    'INSERT INTO prizes (name, total_quantity, notes) VALUES (?, ?, ?)',
    [name, totalQuantity, notes],
  );
  return result.insertId || 0;
};

export const updatePrize = async (
  id: number,
  name: string,
  totalQuantity: number,
  notes: string,
): Promise<void> => {
  const db = getDatabase();
  await db.execute(
    'UPDATE prizes SET name = ?, total_quantity = ?, notes = ? WHERE id = ?',
    [name, totalQuantity, notes, id],
  );
};

export const deletePrize = async (id: number): Promise<void> => {
  const db = getDatabase();
  // Delete associated winners first (cascade)
  await db.execute('DELETE FROM winners WHERE prize_id = ?', [id]);
  await db.execute('DELETE FROM prizes WHERE id = ?', [id]);
};

// Winner operations
export const getAllWinners = async (): Promise<Winner[]> => {
  const db = getDatabase();
  const results = await db.execute(
    'SELECT * FROM winners ORDER BY registered_at DESC',
  );
  return (results.rows as unknown as Winner[]) || [];
};

export const getWinnersByPrize = async (prizeId: number): Promise<Winner[]> => {
  const db = getDatabase();
  const results = await db.execute(
    'SELECT * FROM winners WHERE prize_id = ? ORDER BY registered_at DESC',
    [prizeId],
  );
  return (results.rows as unknown as Winner[]) || [];
};

export const getWinnerCountByPrize = async (
  prizeId: number,
): Promise<number> => {
  const db = getDatabase();
  const results = await db.execute(
    'SELECT COUNT(*) as count FROM winners WHERE prize_id = ?',
    [prizeId],
  );
  const rows = results.rows as unknown as Array<{count: number}>;
  return rows[0]?.count || 0;
};

export const createWinner = async (
  prizeId: number,
  employeeInfo: string,
): Promise<number> => {
  const db = getDatabase();
  const registeredAt = new Date().toISOString();
  const result = await db.execute(
    'INSERT INTO winners (prize_id, employee_info, registered_at) VALUES (?, ?, ?)',
    [prizeId, employeeInfo, registeredAt],
  );
  return result.insertId || 0;
};

export const deleteWinner = async (id: number): Promise<void> => {
  const db = getDatabase();
  await db.execute('DELETE FROM winners WHERE id = ?', [id]);
};

// Combined query for winner list with prize names
export const getWinnersWithPrizeNames = async () => {
  const db = getDatabase();
  const results = await db.execute(`
    SELECT
      w.id,
      w.prize_id,
      w.employee_info,
      w.registered_at,
      p.name as prize_name
    FROM winners w
    INNER JOIN prizes p ON w.prize_id = p.id
    ORDER BY w.registered_at DESC
  `);
  return (results.rows as unknown as Array<Winner & {prize_name: string}>) || [];
};
