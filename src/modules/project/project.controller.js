import { projectAllUserService, projectCreateService, projectDeleteService, projectUpdateService } from "./project.service.js"

export const projectCreateController = async (req, res) => {
    try {
        const result = await projectCreateService(req.validated);
        return res.status(201).json({
            success: true,
            message: "Project is created successfully!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when creating project");
        return res.status(400).json({
            success: false,
            message: "Project is not created",
            error: error.message
        })
    }
}

export const projectUpdateController = async (req, res) => {
    try {
        const { projectId } = req.params;
        const result = await projectUpdateService(projectId, req.validated);
        return res.status(200).json({
            success: true,
            message: "Project is updated successfuly!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when update project");
        return res.status(400).json({
            success: false,
            message: "Project is not updated",
            error: error.message
        })
    }
}

export const projectDeleteController = async (req, res) => {
    try {
        const { projectId } = req.params;
        const result = await projectDeleteService(projectId);
        return res.status(200).json({
            success: true,
            message: "Project is deleted successfuly! and Associated tasks also deleted",
            data: result
        })
    } catch (error) {
        console.error("Error occur when delete project");
        return res.status(400).json({
            success: false,
            message: "Project is not deleted",
            error: error.message
        })
    }
}

export const projectAllUserController = async (req, res) => {
    try {
        // const { userId } = req.params;
        const userId = req.user.id || req.user._id;
        const result = await projectAllUserService(userId);
        return res.status(200).json({
            success: true,
            message: "All Projects fetched successfuly!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when fetching all projects");
        return res.status(400).json({
            success: false,
            message: "Projects is not fetched",
            error: error.message
        })
    }
}