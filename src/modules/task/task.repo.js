import Task from "./task.model.js"


export const findTaskById = async (id) => {
    return await Task.findById(id)
}

export const getAllTasksByProjectId = async (projectId, filters = {}) => {
    const query = { projectId };
    if (filters.status) {
        query.status = filters.status;
    }
    if (filters.dueDate) {
        const date = new Date(`${filters.dueDate}T00:00:00.000Z`);

        if (isNaN(date.getTime())) {
            throw new Error("Invalid dueDate format. Use YYYY-MM-DD");
        }
        const endDate = new Date(date);
        endDate.setUTCDate(endDate.getUTCDate() + 1);

        query.dueDate = {
            $gte: date,
            $lt: endDate
        };
    }
    return await Task.find(query);
};

export const findTaskByTitle = async (title) => {
    return await Task.findOne({
        title
    })
}

export const createTask = async (taskData) => {
    return await Task.create(taskData)
}

export const updateTask = async (id, taskData) => {
    return await Task.findByIdAndUpdate(id, taskData, { new: true, runValidators: true })
}

export const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id)
}