import mongoose, { Document, Schema } from 'mongoose';

export interface IPlanningMilestone {
    description: string;
    status: 'pending' | 'completed';
}

export interface IPlanning {
    name: string;
    routeId: string;
    milestones: IPlanningMilestone[];
}

export interface IPlanningModel extends IPlanning, Document {}

const PlanningMilestoneSchema: Schema = new Schema(
    {
        description: { type: String, required: true },
        status: {
            type: String,
            enum: ['pending', 'completed'],
            required: true,
            default: 'pending'
        }
    },
    {
        _id: false
    }
);

const PlanningSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        routeId: {
            type: Schema.Types.ObjectId,
            ref: 'Route',
            required: true
        },
        milestones: {
            type: [PlanningMilestoneSchema],
            default: []
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model<IPlanningModel>('Planning', PlanningSchema);
