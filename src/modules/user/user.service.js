import { comparePassword, findUserByEmail, hashPassword, signUpUserRepo, tokenCreate } from "./user.repo.js";

export const signUpUserService = async (userData) => {
    const exist = await findUserByEmail(userData.email)
    if (exist) {
        throw new Error("User already exist")
    }
    const hashedPassword = await hashPassword(userData.password)
    return await signUpUserRepo({ ...userData, password: hashedPassword })
}

export const loginUserService = async (loginData) => {
    const exist = await findUserByEmail(loginData.email);
    if (!exist) {
        throw new Error("Email not exist");
    }
    const verifyPassword = await comparePassword(loginData.password, exist.password);
    if (!verifyPassword) {
        throw new Error("Password is wrong")
    }
    const token = await tokenCreate({ id: exist._id, email: exist.email });
    const user = { id: exist._id, name: exist.name, email: exist.email, token };
    return user
}