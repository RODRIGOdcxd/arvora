import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import { PORT } from "./config/env";
import router from "./routes/main";

const app = express();

// Middlewares de seguridad y performance
app.use(helmet());
app.use(cors());
//Comprime json grande antes de enviarlo
app.use(compression());
app.use(express.json());

// Rutas
app.use("/api", router);

// Arranque del servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});