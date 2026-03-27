import { taskRepository } from "../repositories/task.repository.js";
import { categoryRepository } from "../repositories/category.repository.js";

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const validateId = (id) => {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw createHttpError("El id de la tarea no es válido", 400);
  }

  return parsedId;
};

const validateTitle = (title) => {
  const normalizedTitle = typeof title === "string" ? title.trim() : "";

  if (!normalizedTitle) {
    throw createHttpError("El título es obligatorio", 400);
  }

  if (normalizedTitle.length < 3 || normalizedTitle.length > 100) {
    throw createHttpError("El título debe tener entre 3 y 100 caracteres", 400);
  }

  return normalizedTitle;
};

const validateDescription = (description) => {
  const normalizedDescription =
    typeof description === "string" ? description.trim() : "";

  if (!normalizedDescription) {
    throw createHttpError("La descripción es obligatoria", 400);
  }

  if (normalizedDescription.length < 5 || normalizedDescription.length > 500) {
    throw createHttpError(
      "La descripción debe tener entre 5 y 500 caracteres",
      400
    );
  }

  return normalizedDescription;
};

const validatePriority = (priority) => {
  if (!priority) {
    throw createHttpError("La prioridad es obligatoria", 400);
  }

  if (!ALLOWED_PRIORITIES.includes(priority)) {
    throw createHttpError(
      "La prioridad debe ser uno de estos valores: low, medium o high",
      400
    );
  }

  return priority;
};

const validateCompleted = (completed) => {
  if (typeof completed !== "boolean") {
    throw createHttpError("El campo completed debe ser booleano", 400);
  }

  return completed;
};

const validateCategoryId = async (categoryId) => {
  const parsedCategoryId = Number(categoryId);

  if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
    throw createHttpError("La categoría es obligatoria y debe ser válida", 400);
  }

  const category = await categoryRepository.getById(parsedCategoryId);

  if (!category) {
    throw createHttpError("La categoría seleccionada no existe", 400);
  }

  return parsedCategoryId;
};

const ensureTaskExists = async (id) => {
  const task = await taskRepository.getById(id);

  if (!task) {
    throw createHttpError("Tarea no encontrada", 404);
  }

  return task;
};

const getTasks = async () => {
  return taskRepository.getAll();
};

const getTaskById = async (id) => {
  const validId = validateId(id);
  const task = await taskRepository.getById(validId);

  if (!task) {
    throw createHttpError("Tarea no encontrada", 404);
  }

  return task;
};

const createTask = async (payload) => {
  const title = validateTitle(payload.title);
  const description = validateDescription(payload.description);
  const priority = validatePriority(payload.priority);
  const categoryId = await validateCategoryId(payload.categoryId);
  const completed =
    payload.completed === undefined ? false : validateCompleted(payload.completed);

  const result = await taskRepository.create({
    title,
    description,
    priority,
    categoryId,
    completed
  });

  return getTaskById(result.insertId);
};

const updateTask = async (id, payload) => {
  const validId = validateId(id);
  await ensureTaskExists(validId);

  const title = validateTitle(payload.title);
  const description = validateDescription(payload.description);
  const priority = validatePriority(payload.priority);
  const categoryId = await validateCategoryId(payload.categoryId);
  const completed = validateCompleted(payload.completed);

  await taskRepository.update(validId, {
    title,
    description,
    priority,
    categoryId,
    completed
  });

  return getTaskById(validId);
};

const deleteTask = async (id) => {
  const validId = validateId(id);
  const result = await taskRepository.remove(validId);

  if (result.affectedRows === 0) {
    throw createHttpError("Tarea no encontrada", 404);
  }
};

export const taskService = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
