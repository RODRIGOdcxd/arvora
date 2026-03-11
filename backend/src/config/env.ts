/*Archivo de configuración de variables de entorno,
para crear otra capa de seguridad.*/
import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const NODE_ENV = /*process.env.NODE_ENV ||*/ 'development';