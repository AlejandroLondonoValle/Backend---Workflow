import { getConnection } from "../database/database.js";

const SELECT_TASKS = `
  SELECT
    t.id,
    t.title,
    t.description,
    t.completed,
    t.createdAt,
    t.priority,
    t.categoryId,
    c.name AS category
  FROM tasks t
  INNER JOIN categories c ON c.id = t.categoryId
`;

const mapTask = (task) => ({
  ...task,
  completed: Boolean(task.completed)
});

const getAll = async () => {
  const connection = await getConnection();

  try {
    const [rows] = await connection.query(
      `${SELECT_TASKS}
       ORDER BY t.createdAt DESC, t.id DESC`
    );

    return rows.map(mapTask);
  } finally {
    connection.release();
  }
};

const getById = async (id) => {
  const connection = await getConnection();

  try {
    const [rows] = await connection.query(
      `${SELECT_TASKS}
       WHERE t.id = ?`,
      [id]
    );

    if (!rows.length) {
      return null;
    }

    return mapTask(rows[0]);
  } finally {
    connection.release();
  }
};

const create = async (task) => {
  const connection = await getConnection();

  try {
    const [result] = await connection.query(
      `INSERT INTO tasks (title, description, completed, priority, categoryId)
       VALUES (?, ?, ?, ?, ?)`,
      [
        task.title,
        task.description,
        task.completed ? 1 : 0,
        task.priority,
        task.categoryId
      ]
    );

    return result;
  } finally {
    connection.release();
  }
};

const update = async (id, task) => {
  const connection = await getConnection();

  try {
    const [result] = await connection.query(
      `UPDATE tasks
       SET title = ?, description = ?, completed = ?, priority = ?, categoryId = ?
       WHERE id = ?`,
      [
        task.title,
        task.description,
        task.completed ? 1 : 0,
        task.priority,
        task.categoryId,
        id
      ]
    );

    return result;
  } finally {
    connection.release();
  }
};

const remove = async (id) => {
  const connection = await getConnection();

  try {
    const [result] = await connection.query(
      `DELETE FROM tasks
       WHERE id = ?`,
      [id]
    );

    return result;
  } finally {
    connection.release();
  }
};

export const taskRepository = {
  getAll,
  getById,
  create,
  update,
  remove
};
