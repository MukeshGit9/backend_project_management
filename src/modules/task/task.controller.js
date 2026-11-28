import { taskAllTasksService, taskCreateService, taskDeleteService, taskUpdateService } from "./task.service.js";

export const taskCreateController = async (req, res) => {
    try {
        const result = await taskCreateService(req.validated);
        return res.status(201).json({
            success: true,
            message: "Task is created successfully!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when creating Task");
        return res.status(400).json({
            success: false,
            message: "Task is not created",
            error: error.message
        })
    }
}


export const taskUpdateController = async (req, res) => {
    try {
        const { taskId } = req.params;
        const result = await taskUpdateService(taskId, req.validated);
        return res.status(200).json({
            success: true,
            message: "Task is updated successfuly!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when update task");
        return res.status(400).json({
            success: false,
            message: "Task is not updated",
            error: error.message
        })
    }
}


export const taskDeleteController = async (req, res) => {
    try {
        const { taskId } = req.params;
        const result = await taskDeleteService(taskId);
        return res.status(200).json({
            success: true,
            message: "Task is deleted successfuly!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when delete task");
        return res.status(400).json({
            success: false,
            message: "Task is not deleted",
            error: error.message
        })
    }
}


export const taskAllUserController = async (req, res) => {
    try {
        const { projectId } = req.params;
        const {status, dueDate} = req.query;
        console.log("---filter", status, dueDate)
        const result = await taskAllTasksService(projectId,{status, dueDate});
        return res.status(200).json({
            success: true,
            message: "All Tasks fetched successfuly!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when fetching all tasks");
        return res.status(400).json({
            success: false,
            message: "Tasks is not fetched",
            error: error.message
        })
    }
}