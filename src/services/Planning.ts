import PlanningModel, { IPlanning } from '../models/Planning';
import { PaginationParams } from '../library/Pagination';

type PaginatedResult<T> = {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};

type ListResult<T> = PaginatedResult<T> | T[];

const buildSearchFilter = (search?: string) => {
    if (!search || !search.trim()) {
        return {};
    }

    const regex = new RegExp(search.trim(), 'i');

    return {
        $or: [{ name: regex }, { 'milestones.description': regex }]
    };
};

const createPlanning = async (input: IPlanning) => {
    const planning = new PlanningModel(input);
    return await planning.save();
};

const getPlanning = async (planningId: string) => {
    return await PlanningModel.findById(planningId).populate('routeId').exec();
};

const getAllPlannings = async (pagination?: PaginationParams, search?: string): Promise<ListResult<IPlanning>> => {
    const filter = buildSearchFilter(search);

    if (!pagination) {
        return await PlanningModel.find(filter).sort({ _id: 1 }).populate('routeId').exec();
    }

    const { limit, page } = pagination;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([PlanningModel.find(filter).sort({ _id: 1 }).skip(skip).limit(limit).populate('routeId').exec(), PlanningModel.countDocuments(filter)]);

    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};

const getPlanningsByRoute = async (routeId: string) => {
    return await PlanningModel.find({ routeId }).sort({ _id: 1 }).populate('routeId').exec();
};

const updatePlanning = async (planningId: string, input: Partial<IPlanning>) => {
    return await PlanningModel.findByIdAndUpdate(planningId, input, { new: true }).populate('routeId').exec();
};

const deletePlanning = async (planningId: string) => {
    return await PlanningModel.findByIdAndDelete(planningId).exec();
};

const deletePlanningsByRoute = async (routeId: string) => {
    return await PlanningModel.deleteMany({ routeId }).exec();
};

export default {
    createPlanning,
    getPlanning,
    getAllPlannings,
    getPlanningsByRoute,
    updatePlanning,
    deletePlanning,
    deletePlanningsByRoute
};
