import prisma from '../config/prisma'
import { hashPassword, comparePassword } from '../utils/hash'
import { generateToken } from '../utils/jwt'

/**
 * Crear un nuevo usuario
 */
export const createUser = async (
  nombre: string,
  email: string,
  password: string,
  celular: string
) => {
  const hashed = await hashPassword(password)

  const user = await prisma.usuario.create({
    data: {
      nombre,
      email,
      password: hashed,
      celular,
    },
  })

  return user
}

/**
 * Buscar usuario por ID
 */
export const getUserById = async (id: number) => {
  return prisma.usuario.findUnique({ where: { id } })
}

/**
 * Buscar usuario por email
 */
export const getUserByEmail = async (email: string) => {
  return prisma.usuario.findUnique({ where: { email } })
}

/**
 * Actualizar datos de usuario
 */
export const updateUser = async (
  id: number,
  data: Partial<{ nombre: string; email: string; password: string; celular: string }>
) => {
  let updateData = { ...data }

  // Si se envía nueva contraseña, la hasheamos
  if (data.password) {
    updateData.password = await hashPassword(data.password)
  }

  return prisma.usuario.update({
    where: { id },
    data: updateData,
  })
}

/**
 * Eliminar usuario
 */
export const deleteUser = async (id: number) => {
  return prisma.usuario.delete({ where: { id } })
}

/**
 * Login de usuario
 */
export const loginUser = async (email: string, password: string) => {
  const user = await prisma.usuario.findUnique({ where: { email } })
  if (!user) return null

  const valid = await comparePassword(password, user.password)
  if (!valid) return null

  // Generamos un JWT con los datos básicos
  const token = generateToken({ id: user.id, email: user.email })

  // Retornamos usuario sin contraseña + token
  const { password: _, ...safeUser } = user
  return { user: safeUser, token }
}
