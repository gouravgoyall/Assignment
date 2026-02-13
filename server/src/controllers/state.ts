import { Request, Response } from "express";
import { getUniqueStatesService } from "../services/state";

export const getUniqueStates = (req: Request, res: Response) => {
  try {
    const states = getUniqueStatesService();

    res.status(200).json({
      success: true,
      data: states,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch states",
    });
  }
};
