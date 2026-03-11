import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET ?? "default_secret";
const EXPIRATION_TIME = process.env.JWT_EXPIRES_IN;

export const generarToken = (userId) => {
  return jwt.sign({ id: userId }, SECRET, { expiresIn: EXPIRATION_TIME });
};

export const verificarToken = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (error) {
    return null;
  }
};
