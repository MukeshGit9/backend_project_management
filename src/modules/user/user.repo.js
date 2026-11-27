import { User } from "./user.model.js";

export const signUpUserRepo = async (userData) => {
    return await User.create(userData);
}

export const finduserByEmail = async (email) => {
    return await User.findOne({ email: email });
}