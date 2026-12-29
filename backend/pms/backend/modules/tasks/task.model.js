import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project'
    },
    assignee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'to_do', 'completed'],
        default: 'pending'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'low'
    },
    startDate: {
        type: Date,
        required: true
    },
    deadLine: {
        type: Date,
        required: true
    },
    referenceURL: {
        type: String,
        default: null
    },
    description: {
        type: String,
        default: null
    }
}, { timestamps: true })

const Task = mongoose.model("Task", taskSchema)

export default Task