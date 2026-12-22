
import { Router } from "express";

import {
  cadastrarUsuario,
  listarUsuario
} from "../controllers/user.controller.js";

import autenticarToken from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", cadastrarUsuario);
router.get("/me", autenticarToken, listarUsuario);

export default router;
