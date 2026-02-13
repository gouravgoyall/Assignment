import { Request, Response } from "express";
import { getFiltersService } from "../services/filter";

export const getFilters = (req: Request, res: Response) => {
  try {
    const data = getFiltersService();

    res.status(200).json({
      success: true,
      data,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to fetch filters",
    });
  }
};
