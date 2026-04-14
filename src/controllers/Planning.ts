import { NextFunction, Request, Response } from 'express';
import PlanningService from '../services/Planning';
import { parsePagination } from '../library/Pagination';

const createPlanning = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const savedPlanning = await PlanningService.createPlanning(req.body);
        return res.status(201).json(savedPlanning);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readPlanning = async (req: Request, res: Response, next: NextFunction) => {
    const planningId = req.params.planningId;
    try {
        const planning = await PlanningService.getPlanning(planningId);
        return planning ? res.status(200).json(planning) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const pagination = parsePagination(req.query);
        const search = typeof req.query.search === 'string' ? req.query.search : undefined;
        const plannings = await PlanningService.getAllPlannings(pagination, search);
        return res.status(200).json(plannings);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readByRoute = async (req: Request, res: Response, next: NextFunction) => {
    const routeId = req.params.routeId;
    try {
        const plannings = await PlanningService.getPlanningsByRoute(routeId);
        return res.status(200).json(plannings);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const updatePlanning = async (req: Request, res: Response, next: NextFunction) => {
    const planningId = req.params.planningId;
    try {
        const updatedPlanning = await PlanningService.updatePlanning(planningId, req.body);
        return updatedPlanning ? res.status(200).json(updatedPlanning) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const deletePlanning = async (req: Request, res: Response, next: NextFunction) => {
    const planningId = req.params.planningId;
    try {
        const planning = await PlanningService.deletePlanning(planningId);
        return planning ? res.status(200).json(planning) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

export default {
    createPlanning,
    readPlanning,
    readAll,
    readByRoute,
    updatePlanning,
    deletePlanning
};
