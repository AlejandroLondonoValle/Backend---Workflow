import { Router } from "express";
import { methods as taskController } from "../controllers/task.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Tareas
 *     description: Endpoints para gestionar tareas
 *   - name: Categorías
 *     description: Endpoints para consultar categorías
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Category:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Estudio
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-03-25T14:00:00.000Z"
 *     Task:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: Preparar exposición de React
 *         description:
 *           type: string
 *           example: Organizar la demo, revisar rutas y validar el formulario principal.
 *         completed:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-03-25T15:10:00.000Z"
 *         priority:
 *           type: string
 *           enum: [low, medium, high]
 *           example: high
 *         categoryId:
 *           type: integer
 *           example: 1
 *         category:
 *           type: string
 *           example: Estudio
 *     TaskInput:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - priority
 *         - categoryId
 *       properties:
 *         title:
 *           type: string
 *           example: Preparar exposición de React
 *         description:
 *           type: string
 *           example: Organizar la demo, revisar rutas y validar el formulario principal.
 *         completed:
 *           type: boolean
 *           example: false
 *         priority:
 *           type: string
 *           enum: [low, medium, high]
 *           example: high
 *         categoryId:
 *           type: integer
 *           example: 1
 *     TaskUpdateInput:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - completed
 *         - priority
 *         - categoryId
 *       properties:
 *         title:
 *           type: string
 *           example: Preparar exposición de React
 *         description:
 *           type: string
 *           example: Ajustar la interfaz final y revisar las validaciones.
 *         completed:
 *           type: boolean
 *           example: true
 *         priority:
 *           type: string
 *           enum: [low, medium, high]
 *           example: medium
 *         categoryId:
 *           type: integer
 *           example: 2
 *     TaskListResponse:
 *       type: object
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Task'
 *     TaskItemResponse:
 *       type: object
 *       properties:
 *         data:
 *           $ref: '#/components/schemas/Task'
 *     TaskMutationResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Tarea creada correctamente
 *         data:
 *           $ref: '#/components/schemas/Task'
 *     MessageResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Eliminado correctamente
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: El título es obligatorio
 */

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     tags: [Tareas]
 *     summary: Obtener todas las tareas
 *     description: Retorna el listado completo de tareas con la categoría asociada.
 *     responses:
 *       200:
 *         description: Lista de tareas obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskListResponse'
 *             examples:
 *               ok:
 *                 value:
 *                   data:
 *                     - id: 1
 *                       title: Preparar exposición de React
 *                       description: Organizar la demo, revisar rutas y validar el formulario principal.
 *                       completed: false
 *                       createdAt: "2025-03-25T15:10:00.000Z"
 *                       priority: high
 *                       categoryId: 1
 *                       category: Estudio
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/", taskController.getTasks);

/**
 * @swagger
 * /api/tasks/{id}:
 *   get:
 *     tags: [Tareas]
 *     summary: Obtener una tarea por id
 *     description: Retorna una tarea específica junto con el nombre de su categoría.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id de la tarea
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Tarea encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskItemResponse'
 *       400:
 *         description: Id inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Tarea no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Error interno del servidor
 */
router.get("/:id", taskController.getTaskById);

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     tags: [Tareas]
 *     summary: Crear una nueva tarea
 *     description: Registra una tarea nueva. Si no se envía completed, el backend la crea en false.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskInput'
 *           examples:
 *             createTask:
 *               value:
 *                 title: Crear pantalla de dashboard
 *                 description: Maquetar las estadísticas principales y las tarjetas de acceso rápido.
 *                 priority: medium
 *                 categoryId: 2
 *                 completed: false
 *     responses:
 *       201:
 *         description: Tarea creada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskMutationResponse'
 *       400:
 *         description: Datos inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Error interno del servidor
 */
router.post("/", taskController.createTask);

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     tags: [Tareas]
 *     summary: Actualizar una tarea
 *     description: Actualiza completamente la tarea indicada.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id de la tarea a actualizar
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskUpdateInput'
 *           examples:
 *             updateTask:
 *               value:
 *                 title: Crear pantalla de dashboard
 *                 description: Ajustar las tarjetas estadísticas y revisar la navegación.
 *                 priority: high
 *                 categoryId: 2
 *                 completed: true
 *     responses:
 *       200:
 *         description: Tarea actualizada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskMutationResponse'
 *       400:
 *         description: Datos inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Tarea no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Error interno del servidor
 */
router.put("/:id", taskController.updateTask);

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     tags: [Tareas]
 *     summary: Eliminar una tarea
 *     description: Elimina la tarea indicada por id.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id de la tarea a eliminar
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Tarea eliminada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *             examples:
 *               ok:
 *                 value:
 *                   message: Eliminado correctamente
 *       400:
 *         description: Id inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Tarea no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Error interno del servidor
 */
router.delete("/:id", taskController.deleteTask);

export default router;
