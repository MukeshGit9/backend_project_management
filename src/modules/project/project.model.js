import mongoose, { Schema } from "mongoose";

const ProjectSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, "User Id is required"],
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
    }
}, {
    timestamps: true
})

const Project = mongoose.model("Project", ProjectSchema);
export default Project;