import { Request, Response } from 'express'
import { getProfile } from '../services/user.service'

export const getProfile = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  const user = await getProfile(userId)

  res.json(user)
}
