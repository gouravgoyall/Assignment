import { Request, Response } from "express";
import { getOrderDatesByStateService } from "../services/order";

export const getOrderDatesByState = (req: Request, res: Response) => {
  try {
    const { state } = req.query;

    if (!state || typeof state !== "string") {
      return res.status(400).json({
        success: false,
        message: "State query parameter is required",
      });
    }

    const dates = getOrderDatesByStateService(state);

    if (dates.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No orders found for this state",
      });
    }

    res.status(200).json({
      success: true,
      data: dates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch order dates",
    });
  }
};
