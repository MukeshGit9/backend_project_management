import { signUpUserService } from "./user.service.js";

export const signUpUserController = async (req, res) => {
    try {
        const result = await signUpUserService(req.validated);
        return res.status(201).json({
            success: true,
            message: "User created successfuly!",
            data: result
        })
    } catch (error) {
        console.error("Error occur when creating user");
        return res.status(400).json({
            success: false,
            message: "User not created",
            error: error.message
        })
    }
}