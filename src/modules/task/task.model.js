import mongoose, { Schema } from "mongoose";
import { required } from "zod/mini";

const TaskSchema = new Schema({
    projectId: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: [true, "Project Id is required"],
        trim: true
    },
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true
    },
    status: {
        type: String,
        trim: true,
        required: true,
        enum: ["todo", "in-progress", "done"],
        default: "todo"
    },
    dueDate: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
})

const Task = mongoose.model("Task", TaskSchema);
export default Task;