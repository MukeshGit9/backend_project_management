import z from 'zod';

export const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId");

export const projectSchema = z.object({
    userId: objectIdSchema,
    title: z.string().trim().min(1, "Title is required"),
    description: z.string().trim().min(1, "Description is required")
})

export const updateProjectSchema = projectSchema;