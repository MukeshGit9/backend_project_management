import mongoose from "mongoose";
import { createTask, deleteTask, findTaskById, findTaskByTitle, getAllTasksByProjectId, updateTask } from "./task.repo.js";
import { findProjectById } from "../project/project.repo.js";


export const taskCreateService = async (taskData) => {
    const exist = await findTaskByTitle(taskData.title);
    if (exist) {
        throw new Error("Task with this title is already exist");
    }

    return await createTask(taskData);
}


export const taskUpdateService = async (id, taskData) => {
    const exist = await findTaskById(id);
    if (!exist) {
        throw new Error("Task not exist")
    }

    return await updateTask(id, taskData)
}


export const taskDeleteService = async (id) => {
    const exist = await findTaskById(id);
    if (!exist) {
        throw new Error("Task not exist")
    }

    return await deleteTask(id)
}

export const taskAllTasksService = async (projectId, filters) => {

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
        throw new Error("Invalid task ID");
    }
    const exist = await findProjectById(projectId);
    if (!exist) {
        throw new Error("Project does not exist")
    }
    return await getAllTasksByProjectId(projectId, filters)
}