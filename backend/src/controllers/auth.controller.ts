import { Request, Response } from 'express'
import { createUser } from '../services/user.service'
import { loginUser } from '../services/auth.service'
import { generateToken } from '../utils/jwt'

export const register = async (req: Request, res: Response) => {
  const { nombre, email, password, celular } = req.body

  if ( !nombre || !email || !password || !celular) {
    return res.status(400).json({ message: 'Datos incompletos' })
  }

  const user = await createUser(nombre, email, password, celular)

  res.status(201).json({
    id: user.id,
    email: user.email
  })
}

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body

  const user = await loginUser(email, password)

  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas' })
  }

  const token = generateToken({
    userId: user.id,
    email: user.email
  })

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email
    }
  })
}
