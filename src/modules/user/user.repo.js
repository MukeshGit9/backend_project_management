import { User } from "./user.model.js";
import bcrypt from "bcryptjs";

export const signUpUserRepo = async (userData) => {
    return await User.create(userData);
}

export const finduserByEmail = async (email) => {
    return await User.findOne({ email: email });
}

export const hashPassword = async (password) => {
    return await bcrypt.hash(password, 12);
}

export const comparePassword = async (password, email) => {
    const user = await finduserByEmail(email)
    return await bcrypt.compare(password, user.password)
}