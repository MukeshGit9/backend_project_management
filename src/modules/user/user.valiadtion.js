import {z} from 'zod';

export const baseAuthSchema = z.object({
    email:z.string().email("Invalid email").trim().toLowerCase(),
    password:z.string().min(6, "Password must be atleast 6 charecters")
})

export const userSchema = baseAuthSchema.extend({
    name:z.string().trim()
})

export const loginSchema = baseAuthSchema;