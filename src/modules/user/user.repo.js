import { User } from "./user.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { SECRET } from "../../config/env.js";

export const signUpUserRepo = async (userData) => {
    const user = await User.create(userData);

    const { password, ...userWithoutPassword } = user.toObject();

    return userWithoutPassword;
}

export const findUserByEmail = async (email) => {
    return await User.findOne({ email: email });
}

export const finduserById = async (id) => {
    return await User.findById(id);
}

export const hashPassword = async (password) => {
    return await bcrypt.hash(password, 12);
}

export const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword)
}

export const tokenCreate = async (payload) => {
    return jwt.sign(payload, SECRET, { expiresIn: '1d' })
}