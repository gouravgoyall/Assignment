import { Router } from "express";
import { getOrderDatesByState } from "../controllers/order";

const router = Router();

router.get("/dates", getOrderDatesByState);

export default router;
