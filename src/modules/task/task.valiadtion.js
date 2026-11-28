import z from 'zod';

export const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId");

export const taskSchema = z.object({
    projectId: objectIdSchema,
    title: z.string().trim().min(1, "Title is required"),
    description: z.string().trim().min(1, "Description is required"),
    status: z.enum(["todo", "in-progress", "done"]).default('todo'),
    dueDate: z.coerce.date({
        required_error: "Due date is required"
    }),
})

export const updateTaskSchema = taskSchema;