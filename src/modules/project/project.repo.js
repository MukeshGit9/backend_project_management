import Task from "../task/task.model.js";
import { getAllTasksByProjectId } from "../task/task.repo.js";
import Project from "./project.model.js";

export const findProjectById = async (id) => {
    return await Project.findById(id)
}

export const getAllProjectsByUserId = async (userId) => {
    return await Project.find({
        userId
    })

}

export const findProjectByTitle = async (title) => {
    return await Project.findOne({
        title
    })
}

export const createProject = async (projectData) => {
    return await Project.create(projectData)
}

export const updateProject = async (id, projectData) => {
    return await Project.findByIdAndUpdate(id, projectData, { new: true, runValidators: true })
}

export const deleteProject = async (id) => {
    await Task.deleteMany({ projectId: id });
    return await Project.findByIdAndDelete(id)
}