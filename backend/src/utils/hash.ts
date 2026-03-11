import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;
//Recibe una contraseña
export const hashPassword = async (password: string) => {
    //hashea la contraseña y la devuelve
    return bcrypt.hash(password, SALT_ROUNDS)
}
//Funcion para comparar la contraseña ingresada
export const comparePassword = async (password: string, hashedPassword: string) => {
    return bcrypt.compare(password, hashedPassword)
}