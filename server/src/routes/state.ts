import { Router } from "express";
import { getUniqueStates } from "../controllers/state";

const router = Router();

router.get("/", getUniqueStates);

export default router;
