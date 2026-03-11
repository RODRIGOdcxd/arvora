import prisma from "../config/prisma";
import { comparePassword } from "../utils/hash";
//Servicio para el login de usuario
export const loginUser = async (email: string, password: string) => {
  //Buscar Usuario en la base de datos
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return null

  //Comparar contraseña
  const valid = await comparePassword(password, user.password)
  if (!valid) return null

  return user
}