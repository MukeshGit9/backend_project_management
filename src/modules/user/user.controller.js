import { success } from "zod";
import { loginUserService, signUpUserService } from "./user.service.js";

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

export const loginUserController = async (req, res) => {
    try {
        const result = await loginUserService(req.validated);
        return res.status(200).json({
            success: true,
            message: "User loged in successfuly!",
            data: {
                id: result.id,
                name: result.name,
                email: result.email,
                token: result.token
            }
        })
    } catch (error) {
        console.error("Error occur when login user");
        return res.status(400).json({
            success: false,
            message: "User not Exist",
            error: error.message
        })
    }
}