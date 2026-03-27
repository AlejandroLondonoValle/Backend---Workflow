import { Router } from "express";
import { methods as categoryController } from "../controllers/category.controller.js";

const router = Router();

/**
 * @swagger
 * /api/categories:
 *   get:
 *     tags: [Categorías]
 *     summary: Obtener todas las categorías
 *     description: Retorna las categorías disponibles para poblar el selector del frontend.
 *     responses:
 *       200:
 *         description: Lista de categorías obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Category'
 *             examples:
 *               ok:
 *                 value:
 *                   data:
 *                     - id: 1
 *                       name: Estudio
 *                       createdAt: "2025-03-25T14:00:00.000Z"
 *                     - id: 2
 *                       name: Trabajo
 *                       createdAt: "2025-03-25T14:00:00.000Z"
 *       500:
 *         description: Error interno del servidor
 */
router.get("/", categoryController.getCategories);

export default router;
