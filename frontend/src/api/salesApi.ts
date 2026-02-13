import axiosInstance from "./axios";

interface DashboardPayload {
  state: string;
  fromDate: string;
  toDate: string;
}

export const getSalesDashboard = async (payload: DashboardPayload) => {
  const response = await axiosInstance.post("/sales/dashboard", payload);

  return response.data.data;
};
