import { finduserByEmail, signUpUserRepo } from "./user.repo.js";

export const signUpUserService = async (userData) => {
    const exist =await finduserByEmail(userData.email)
    if (exist) {
        throw new Error("User already exist")
    }
    return await signUpUserRepo(userData)
}