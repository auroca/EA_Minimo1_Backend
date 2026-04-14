import express from 'express';
import controller from '../controllers/Planning';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: plannings
 *     description: CRUD endpoints for Plannings
 *
 * components:
 *   schemas:
 *     PlanningMilestone:
 *       type: object
 *       properties:
 *         description:
 *           type: string
 *           example: "Completar la preparación"
 *         status:
 *           type: string
 *           enum: [pending, completed]
 *           example: "completed"
 *
 *     Planning:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789999"
 *         name:
 *           type: string
 *           example: "Planificación de la ruta"
 *         routeId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         milestones:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/PlanningMilestone'
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2026-03-13T09:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2026-03-13T09:30:00.000Z"
 *
 *     PlanningCreate:
 *       type: object
 *       required:
 *         - name
 *         - routeId
 *       properties:
 *         name:
 *           type: string
 *           example: "Planificación de la ruta"
 *         routeId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         milestones:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/PlanningMilestone'
 *
 *     PlanningUpdate:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Planificación actualizada"
 *         routeId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         milestones:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/PlanningMilestone'
 */

/**
 * @openapi
 * /plannings:
 *   get:
 *     summary: List all Plannings
 *     tags: [plannings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           enum: [10, 25, 50]
 *         description: Page size. Use together with page to enable pagination.
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Page number. Use together with limit to enable pagination.
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Search by planning name or milestone description.
 *     responses:
 *       200:
 *         description: OK. If limit and page are omitted, returns the full list.
 *       401:
 *         description: Unauthorized
 */
router.get('/', controller.readAll);

/**
 * @openapi
 * /plannings/route/{routeId}:
 *   get:
 *     summary: List all Plannings for a Route
 *     tags: [plannings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: routeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Route ObjectId
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */
router.get('/route/:routeId', controller.readByRoute);

/**
 * @openapi
 * /plannings/{planningId}:
 *   get:
 *     summary: Get a Planning by ID
 *     tags: [plannings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: planningId
 *         required: true
 *         schema:
 *           type: string
 *         description: Planning ObjectId
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: Not found
 *       401:
 *         description: Unauthorized
 */
router.get('/:planningId', controller.readPlanning);

/**
 * @openapi
 * /plannings:
 *   post:
 *     summary: Create a Planning
 *     tags: [plannings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PlanningCreate'
 *     responses:
 *       201:
 *         description: Created
 *       422:
 *         description: Validation failed (Joi)
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post('/', ValidateJoi(Schemas.Planning.create), controller.createPlanning);

/**
 * @openapi
 * /plannings/{planningId}:
 *   put:
 *     summary: Update a Planning by ID
 *     tags: [plannings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: planningId
 *         required: true
 *         schema:
 *           type: string
 *         description: Planning ObjectId
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PlanningUpdate'
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 *       422:
 *         description: Validation failed (Joi)
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.put('/:planningId', ValidateJoi(Schemas.Planning.update), controller.updatePlanning);

/**
 * @openapi
 * /plannings/{planningId}:
 *   delete:
 *     summary: Delete a Planning by ID
 *     tags: [plannings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: planningId
 *         required: true
 *         schema:
 *           type: string
 *         description: Planning ObjectId
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: Not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.delete('/:planningId', controller.deletePlanning);

export default router;
