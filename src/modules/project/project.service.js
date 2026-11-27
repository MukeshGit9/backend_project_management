import { finduserById } from "../user/user.repo.js";
import mongoose from "mongoose";

import { createProject, deleteProject, findProjectById, findProjectByTitle, getAllProjectsByUserId, updateProject } from "./project.repo.js"

export const projectCreateService = async (projectData) => {
    const exist = await findProjectByTitle(projectData.title);
    if (exist) {
        throw new Error("Project with this title is already exist");
    }

    return await createProject(projectData);
}

export const projectUpdateService = async (id, projectData) => {
    const exist = await findProjectById(id);
    if (!exist) {
        throw new Error("Project not exist")
    }

    return await updateProject(id, projectData)
}

export const projectDeleteService = async (id) => {
    const exist = await findProjectById(id);
    if (!exist) {
        throw new Error("Project not exist")
    }

    return await deleteProject(id)
}

export const projectAllUserService = async (userId) => {

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new Error("Invalid user ID");
    }
    const exist = await finduserById(userId);
    if (!exist) {
        throw new Error("User does not exist")
    }
    return await getAllProjectsByUserId(userId)
}