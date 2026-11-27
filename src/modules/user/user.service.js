import { finduserByEmail, hashPassword, signUpUserRepo } from "./user.repo.js";

export const signUpUserService = async (userData) => {
    const exist = await finduserByEmail(userData.email)
    if (exist) {
        throw new Error("User already exist")
    }
    const hashedPassword = await hashPassword(userData.password)
    return await signUpUserRepo({ ...userData, password: hashedPassword })
}