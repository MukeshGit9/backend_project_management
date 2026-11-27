import {z} from 'zod';

export const userSchema = z.object({
    name:z.string().trim(),
    email:z.string().email("Invalid email").trim().toLowerCase(),
    password:z.string().min(6, "Password must be atleast 6 charecters")
})

