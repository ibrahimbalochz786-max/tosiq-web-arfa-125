import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer'
    },
    status: {
        type: String,
        enum: ['active', 'pending', 'cancelled', 'completed'],
        default: 'pending'
    },
    startDate: {
        type: Date,
        required: true
    },
    deadLine: {
        type: Date,
        required: true
    },
    notes: {
        type: String,
        default: null
    }
}, { timestamps: true })

const Project = mongoose.model("Project", projectSchema)

export default Project