import { Router } from "express";
import {
  getSalesByCity,
  getSalesByProduct,
  getSalesByCategory,
  getSalesBySubCategory,
  getSalesBySegment,
  getSalesDashboard,
} from "../controllers/sale";

const router = Router();

router.post("/city", getSalesByCity);
router.post("/product", getSalesByProduct);
router.post("/category", getSalesByCategory);
router.post("/sub-category", getSalesBySubCategory);
router.post("/segment", getSalesBySegment);

router.post("/dashboard", getSalesDashboard);

export default router;
