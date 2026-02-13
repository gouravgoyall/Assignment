import { Router } from "express";
import { getFilters } from "../controllers/filter";

const router = Router();

router.get("/", getFilters);

export default router;
