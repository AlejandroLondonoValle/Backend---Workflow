import { taskService } from "../services/task.service.js";

const handleError = (res, error) => {
  if (error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  console.error(error);
  return res.status(500).json({ message: "Error interno del servidor" });
};

const getTasks = async (req, res) => {
  try {
    const data = await taskService.getTasks();
    return res.json({ data });
  } catch (error) {
    return handleError(res, error);
  }
};

const getTaskById = async (req, res) => {
  try {
    const data = await taskService.getTaskById(req.params.id);
    return res.json({ data });
  } catch (error) {
    return handleError(res, error);
  }
};

const createTask = async (req, res) => {
  try {
    const data = await taskService.createTask(req.body);

    return res.status(201).json({
      message: "Tarea creada correctamente",
      data
    });
  } catch (error) {
    return handleError(res, error);
  }
};

const updateTask = async (req, res) => {
  try {
    const data = await taskService.updateTask(req.params.id, req.body);

    return res.json({
      message: "Tarea actualizada correctamente",
      data
    });
  } catch (error) {
    return handleError(res, error);
  }
};

const deleteTask = async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id);

    return res.json({
      message: "Eliminado correctamente"
    });
  } catch (error) {
    return handleError(res, error);
  }
};

export const methods = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
