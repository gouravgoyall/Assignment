import {
  getSalesByCityService,
  getSalesByProductService,
  getSalesByCategoryService,
  getSalesBySubCategoryService,
  getSalesBySegmentService,
  getSalesDashboardService,
} from "../services/sale";

const validateBody = (body: any) => {
  const { state, fromDate, toDate } = body;

  if (!state || !fromDate || !toDate) {
    return false;
  }

  return true;
};

export const getSalesByCity = (req: any, res: any) => {
  try {
    if (!validateBody(req.body)) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { state, fromDate, toDate } = req.body;

    const data = getSalesByCityService(state, fromDate, toDate);

    res.status(200).json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getSalesByProduct = (req: any, res: any) => {
  try {
    if (!validateBody(req.body)) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { state, fromDate, toDate } = req.body;

    const data = getSalesByProductService(state, fromDate, toDate);

    res.status(200).json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getSalesByCategory = (req: any, res: any) => {
  try {
    if (!validateBody(req.body)) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { state, fromDate, toDate } = req.body;

    const data = getSalesByCategoryService(state, fromDate, toDate);

    res.status(200).json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getSalesBySubCategory = (req: any, res: any) => {
  try {
    if (!validateBody(req.body)) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { state, fromDate, toDate } = req.body;

    const data = getSalesBySubCategoryService(state, fromDate, toDate);

    res.status(200).json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getSalesBySegment = (req: any, res: any) => {
  try {
    if (!validateBody(req.body)) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { state, fromDate, toDate } = req.body;

    const data = getSalesBySegmentService(state, fromDate, toDate);

    res.status(200).json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getSalesDashboard = (req: any, res: any) => {
  try {
    if (!validateBody(req.body)) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { state, fromDate, toDate } = req.body;

    const data = getSalesDashboardService(state, fromDate, toDate);

    res.status(200).json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
