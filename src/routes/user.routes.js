
import { Router } from "express";
import { cadastrarUsuario } from "../controllers/user.controller.js";

const router = Router();

router.post("/", cadastrarUsuario);

export default router;
