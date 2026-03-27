import { getConnection } from "../database/database.js";

const getAll = async () => {
  const connection = await getConnection();

  try {
    const [rows] = await connection.query(
      `SELECT id, name, createdAt
       FROM categories
       ORDER BY name ASC`
    );

    return rows;
  } finally {
    connection.release();
  }
};

const getById = async (id) => {
  const connection = await getConnection();

  try {
    const [rows] = await connection.query(
      `SELECT id, name, createdAt
       FROM categories
       WHERE id = ?`,
      [id]
    );

    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const categoryRepository = {
  getAll,
  getById
};
